import { useEffect, useRef, useCallback } from 'react'
import { EditorView, keymap, lineNumbers, highlightActiveLineGutter, highlightSpecialChars, drawSelection, rectangularSelection } from '@codemirror/view'
import { EditorState, Compartment } from '@codemirror/state'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { python } from '@codemirror/lang-python'
import { oneDark } from '@codemirror/theme-one-dark'
import { bracketMatching, indentOnInput, syntaxHighlighting, defaultHighlightStyle } from '@codemirror/language'
import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from '@codemirror/autocomplete'
import { useVFS } from '../../store/vfsStore'
import { useApp } from '../../store/appStore'
import { useSettings } from '../../store/settingsStore'
import styles from './Editor.module.css'

// ── Debounce ───────────────────────────────────────────────────────────────

function useDebounce<T extends (...args: any[]) => any>(fn: T, delay: number): T {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  return useCallback((...args: Parameters<T>) => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = setTimeout(() => fn(...args), delay)
  }, [fn, delay]) as T
}

// ── Component ──────────────────────────────────────────────────────────────

export default function Editor() {
  const { openFileId, editorContent, setEditorContent, runCode, pyodideStatus } = useApp()
  const { getNode, updateContent } = useVFS()
  const { theme, fontSize } = useSettings()

  const editorRef = useRef<HTMLDivElement>(null)
  const viewRef = useRef<EditorView | null>(null)
  const themeCompartment = useRef(new Compartment())
  const fontCompartment = useRef(new Compartment())

  const openFile = getNode(openFileId ?? '')

  // Debounced save to VFS
  const debouncedSave = useDebounce(async (id: string, content: string) => {
    await updateContent(id, content)
  }, 600)

  // Build editor theme extension
  const buildFontTheme = (size: number) =>
    EditorView.theme({
      '&': { fontSize: `${size}px`, height: '100%' },
      '.cm-scroller': { fontFamily: 'var(--font-mono)' },
    })

  // Initialize editor
  useEffect(() => {
    if (!editorRef.current) return

    const initialContent = openFile?.content ?? '# Open a file from the Files tab\n'

    const startState = EditorState.create({
      doc: initialContent,
      extensions: [
        // Core setup
        lineNumbers(),
        highlightActiveLineGutter(),
        highlightSpecialChars(),
        history(),
        drawSelection(),
        rectangularSelection(),
        indentOnInput(),
        bracketMatching(),
        closeBrackets(),
        autocompletion(),
        syntaxHighlighting(defaultHighlightStyle, { fallback: true }),

        // Language
        python(),

        // Keymaps
        keymap.of([
          indentWithTab,
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...historyKeymap,
          ...completionKeymap,
        ]),

        // Theme (in compartment for live switching)
        themeCompartment.current.of(theme === 'dark' ? oneDark : []),
        fontCompartment.current.of(buildFontTheme(fontSize)),

        // On change handler
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            const content = update.state.doc.toString()
            setEditorContent(content)
            if (openFileId) debouncedSave(openFileId, content)
          }
        }),
      ],
    })

    const view = new EditorView({
      state: startState,
      parent: editorRef.current,
    })

    viewRef.current = view

    return () => {
      view.destroy()
      viewRef.current = null
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openFileId]) // Re-create editor when file changes

  // Sync theme changes without re-creating editor
  useEffect(() => {
    viewRef.current?.dispatch({
      effects: themeCompartment.current.reconfigure(theme === 'dark' ? oneDark : []),
    })
  }, [theme])

  // Sync font size changes
  useEffect(() => {
    viewRef.current?.dispatch({
      effects: fontCompartment.current.reconfigure(buildFontTheme(fontSize)),
    })
  }, [fontSize])

  const isRunnable = pyodideStatus === 'ready' || pyodideStatus === 'idle'

  // ── Download file ──
  const downloadFile = () => {
    if (!openFile) return
    const blob = new Blob([editorContent], { type: 'text/x-python' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = openFile.name
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className={styles.container}>
      {/* Toolbar */}
      <div className={styles.toolbar}>
        <div className={styles.fileInfo}>
          {openFile ? (
            <>
              <span className={styles.fileIcon}>🐍</span>
              <span className={styles.fileName}>{openFile.name}</span>
              <span className={styles.fileBadge}>Python</span>
            </>
          ) : (
            <span className={styles.noFile}>No file open — go to Files tab</span>
          )}
        </div>

        <div className={styles.toolbarActions}>
          {openFile && (
            <button className={styles.toolBtn} onClick={downloadFile} title="Download .py file">
              ⬇️
            </button>
          )}
          <button
            className={`${styles.runBtn} ${!isRunnable ? styles.runBtnLoading : ''}`}
            onClick={runCode}
            disabled={!openFile || pyodideStatus === 'running'}
            title="Run code (switches to Run tab)"
          >
            {pyodideStatus === 'running' ? (
              <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Running</>
            ) : pyodideStatus === 'loading' ? (
              <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /> Loading Python</>
            ) : (
              <>▶ Run</>
            )}
          </button>
        </div>
      </div>

      {/* Font size adjuster */}
      <FontSizeBar />

      {/* Editor mount point */}
      {openFile ? (
        <div ref={editorRef} className={styles.editor} />
      ) : (
        <EmptyState />
      )}
    </div>
  )
}

// ── Font size bar ──────────────────────────────────────────────────────────

function FontSizeBar() {
  const { fontSize, setFontSize } = useSettings()
  return (
    <div className={styles.fontBar}>
      <span className={styles.fontLabel}>Font</span>
      <button className={styles.fontBtn} onClick={() => setFontSize(fontSize - 1)} aria-label="Decrease font size">A−</button>
      <span className={styles.fontSize}>{fontSize}px</span>
      <button className={styles.fontBtn} onClick={() => setFontSize(fontSize + 1)} aria-label="Increase font size">A+</button>
    </div>
  )
}

// ── Empty state ────────────────────────────────────────────────────────────

function EmptyState() {
  const { setActiveTab } = useApp()
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIllustration}>
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.3">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
        </svg>
      </div>
      <h3 className={styles.emptyTitle}>No file open</h3>
      <p className={styles.emptyDesc}>Open a file from the Files tab to start editing</p>
      <button className="btn btn-primary" onClick={() => setActiveTab('files')}>
        📁 Go to Files
      </button>
    </div>
  )
}
