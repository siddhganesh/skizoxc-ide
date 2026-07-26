import { useRef, useEffect } from 'react'
import { useApp, type OutputLine } from '../../store/appStore'
import { parseAndExplainError } from '../../utils/aiAssistant'
import styles from './Runner.module.css'

// ── Output line renderer ───────────────────────────────────────────────────

function OutputLineView({ line }: { line: OutputLine }) {
  const classMap: Record<OutputLine['kind'], string> = {
    stdout: styles.stdout,
    stderr: styles.stderr,
    system: styles.system,
    error:  styles.error,
  }
  return (
    <div className={`${styles.line} ${classMap[line.kind]}`}>
      {line.kind === 'system' && <span className={styles.linePrefix}>❯</span>}
      {line.kind === 'stderr' && <span className={styles.linePrefix}>⚠</span>}
      {line.kind === 'error'  && <span className={styles.linePrefix}>✖</span>}
      <span className={styles.lineContent}>{line.content}</span>
    </div>
  )
}

// ── Status bar ─────────────────────────────────────────────────────────────

function StatusBar() {
  const { pyodideStatus, loadingMessage } = useApp()

  const statusConfig = {
    idle:    { color: styles.statusIdle,    dot: '⬤', label: 'Python not loaded' },
    loading: { color: styles.statusLoading, dot: '⬤', label: loadingMessage || 'Loading...' },
    ready:   { color: styles.statusReady,   dot: '⬤', label: 'Python ready' },
    running: { color: styles.statusRunning, dot: '⬤', label: 'Running...' },
    error:   { color: styles.statusError,   dot: '⬤', label: 'Error loading Python' },
  }

  const { color, dot, label } = statusConfig[pyodideStatus]

  return (
    <div className={`${styles.statusBar} ${color}`}>
      <span className={`${styles.statusDot} ${pyodideStatus === 'loading' || pyodideStatus === 'running' ? styles.pulsing : ''}`}>
        {dot}
      </span>
      <span className={styles.statusLabel}>{label}</span>
    </div>
  )
}

// ── Main Runner ────────────────────────────────────────────────────────────

export default function Runner() {
  const { output, clearOutput, runCode, pyodideStatus, setActiveTab, editorContent } = useApp()
  const bottomRef = useRef<HTMLDivElement>(null)

  // Auto-scroll to bottom on new output
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [output])

  const isRunning = pyodideStatus === 'running'
  const isLoading = pyodideStatus === 'loading'

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <span className={styles.terminalIcon}>⬛</span>
          <span className={styles.title}>Output Console</span>
          {output.length > 0 && (
            <span className={styles.lineCount}>{output.length} lines</span>
          )}
        </div>
        <div className={styles.headerActions}>
          <button
            className={styles.clearBtn}
            onClick={clearOutput}
            disabled={output.length === 0}
            aria-label="Clear output"
          >
            Clear
          </button>
          <button
            className={`${styles.runBtn} ${isRunning ? styles.running : ''}`}
            onClick={runCode}
            disabled={isRunning || isLoading}
            aria-label="Run code"
          >
            {isRunning
              ? <><span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} /> Running</>
              : '▶ Run Again'
            }
          </button>
        </div>
      </div>

      {/* Status bar */}
      <StatusBar />

      {/* Output area */}
      <div className={styles.outputArea}>
        {/* Loading Pyodide state */}
        {isLoading && output.length === 0 && (
          <div className={styles.loadingState}>
            <div className={styles.loadingSpinner}>
              <div className={styles.snake}>🐍</div>
            </div>
            <p className={styles.loadingTitle}>Loading Python Runtime</p>
            <p className={styles.loadingDesc}>
              Downloading Pyodide (CPython for WebAssembly).<br/>
              This takes ~8 MB on first load — it will be cached offline afterwards.
            </p>
            <div className={styles.loadingBar}>
              <div className={styles.loadingBarFill} />
            </div>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && output.length === 0 && (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>▶</div>
            <p className={styles.emptyTitle}>No output yet</p>
            <p className={styles.emptyDesc}>
              Write code in the <strong>Code</strong> tab, then press <strong>▶ Run</strong> to execute it.
            </p>
            <div className={styles.quickActions}>
              <button className="btn btn-ghost" onClick={() => setActiveTab('editor')}>
                ✏️ Go to Editor
              </button>
            </div>
          </div>
        )}

        {/* Output lines */}
        {output.map((line) => {
          const isErr = line.kind === 'error'
          const aiHelp = isErr ? parseAndExplainError(line.content, editorContent) : null

          return (
            <div key={line.id}>
              <OutputLineView line={line} />
              
              {/* AI Assistant Explanation Box */}
              {isErr && aiHelp && (
                <div className={styles.aiCard}>
                  <div className={styles.aiHeader}>
                    <span className={styles.aiBadge}>🤖 skizoxc AI Assistant</span>
                    <span className={styles.aiErrorType}>{aiHelp.errorType}</span>
                  </div>
                  <div className={styles.aiBody}>
                    {aiHelp.lineNum && (
                      <div className={styles.aiLineTag}>
                        📌 <strong>Galti Line {aiHelp.lineNum} me hai!</strong>
                      </div>
                    )}
                    <p className={styles.aiSummary}>{aiHelp.summary}</p>
                    <div className={styles.aiFixBox}>
                      <span className={styles.aiFixTitle}>💡 Kaise Sahi Karein:</span>
                      <p className={styles.aiFixText}>{aiHelp.fixSuggestion}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )
        })}

        {/* Running indicator */}
        {isRunning && (
          <div className={styles.runningIndicator}>
            <span className="spinner" style={{ width: 14, height: 14, borderWidth: 2 }} />
            <span>Executing...</span>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Quick tip */}
      <div className={styles.tipBar}>
        <span>💡 Tip: use <code>print()</code> to output values · Supports numpy, pandas, matplotlib</span>
      </div>
    </div>
  )
}
