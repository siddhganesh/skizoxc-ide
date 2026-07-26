// appStore.ts — Central app state (active tab, open file, Pyodide runner)
import React, {
  createContext, useCallback, useContext, useEffect, useRef, useState,
} from 'react'
import type { WorkerOutMessage } from '../workers/pyodide.worker'

// ── Types ──────────────────────────────────────────────────────────────────

export type AppTab = 'files' | 'editor' | 'run' | 'library' | 'tutorials'

export type PyodideStatus = 'idle' | 'loading' | 'ready' | 'running' | 'error'

export interface OutputLine {
  id: string
  content: string
  kind: 'stdout' | 'stderr' | 'system' | 'error'
}

export interface AppContextValue {
  // Navigation
  activeTab: AppTab
  setActiveTab: (tab: AppTab) => void

  // Open file
  openFileId: string | null
  openFile: (id: string) => void

  // Editor content (live, in-memory)
  editorContent: string
  setEditorContent: (code: string) => void

  // Runner
  pyodideStatus: PyodideStatus
  loadingMessage: string
  output: OutputLine[]
  runCode: () => void
  clearOutput: () => void
  loadCodeSnippet: (code: string) => void
}

// ── Context ────────────────────────────────────────────────────────────────

export const AppContext = createContext<AppContextValue | null>(null)

// ── Provider ───────────────────────────────────────────────────────────────

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeTab, setActiveTabState] = useState<AppTab>('files')
  const [openFileId, setOpenFileId] = useState<string | null>(null)
  const [editorContent, setEditorContent] = useState('')
  const [pyodideStatus, setPyodideStatus] = useState<PyodideStatus>('idle')
  const [loadingMessage, setLoadingMessage] = useState('')
  const [output, setOutput] = useState<OutputLine[]>([])

  const workerRef = useRef<Worker | null>(null)
  const runIdRef = useRef(0)

  // Init Pyodide worker eagerly
  useEffect(() => {
    const worker = new Worker(
      new URL('../workers/pyodide.worker.ts', import.meta.url),
      { type: 'module' }
    )
    workerRef.current = worker

    worker.onmessage = (e: MessageEvent<WorkerOutMessage>) => {
      const msg = e.data
      switch (msg.type) {
        case 'loading':
          setPyodideStatus('loading')
          setLoadingMessage(msg.message)
          break

        case 'ready':
          setPyodideStatus('ready')
          setLoadingMessage('')
          break

        case 'init_error':
          setPyodideStatus('error')
          setLoadingMessage(msg.message)
          break

        case 'stdout':
          setOutput((prev) => [...prev, {
            id: `${msg.id}-${Date.now()}-${Math.random()}`,
            content: msg.line,
            kind: 'stdout',
          }])
          break

        case 'stderr':
          setOutput((prev) => [...prev, {
            id: `${msg.id}-${Date.now()}-${Math.random()}`,
            content: msg.line,
            kind: 'stderr',
          }])
          break

        case 'done':
          setPyodideStatus('ready')
          if (msg.error) {
            setOutput((prev) => [...prev, {
              id: `err-${Date.now()}`,
              content: msg.error!,
              kind: 'error',
            }])
          }
          break
      }
    }

    worker.onerror = (e) => {
      setPyodideStatus('error')
      setLoadingMessage(`Worker error: ${e.message}`)
    }

    // Start initializing Pyodide in the background
    worker.postMessage({ type: 'init' })

    return () => { worker.terminate() }
  }, [])

  const setActiveTab = useCallback((tab: AppTab) => {
    setActiveTabState(tab)
  }, [])

  const openFile = useCallback((id: string) => {
    setOpenFileId(id)
    setActiveTabState('editor')
  }, [])

  const runCode = useCallback(() => {
    if (!workerRef.current) return
    if (!editorContent.trim()) return

    const id = String(++runIdRef.current)
    setOutput([{
      id: `sys-${id}`,
      content: `▶ Running...`,
      kind: 'system',
    }])
    setPyodideStatus('running')
    setActiveTabState('run')

    workerRef.current.postMessage({ type: 'run', code: editorContent, id })
  }, [editorContent])

  const clearOutput = useCallback(() => setOutput([]), [])

  const loadCodeSnippet = useCallback((code: string) => {
    setEditorContent(code)
    setActiveTabState('editor')
  }, [])

  const value: AppContextValue = {
    activeTab,
    setActiveTab,
    openFileId,
    openFile,
    editorContent,
    setEditorContent,
    pyodideStatus,
    loadingMessage,
    output,
    runCode,
    clearOutput,
    loadCodeSnippet,
  }

  return React.createElement(AppContext.Provider, { value }, children)
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
