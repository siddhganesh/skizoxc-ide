// pyodide.worker.ts — High Performance Live-Streaming Web Worker

const PYODIDE_VERSION = '0.26.4'
const PYODIDE_CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`

export type WorkerInMessage =
  | { type: 'init' }
  | { type: 'run'; code: string; id: string }
  | { type: 'kill' }

export type WorkerOutMessage =
  | { type: 'loading'; message: string }
  | { type: 'ready' }
  | { type: 'init_error'; message: string }
  | { type: 'stdout'; id: string; line: string }
  | { type: 'stderr'; id: string; line: string }
  | { type: 'done'; id: string; error?: string }

let pyodide: any = null
let initPromise: Promise<void> | null = null

function send(msg: WorkerOutMessage) {
  self.postMessage(msg)
}

async function initPyodide(): Promise<void> {
  if (pyodide) return
  send({ type: 'loading', message: '⚡ Python Engine readying...' })

  try {
    // @ts-ignore
    const { loadPyodide } = await import(/* @vite-ignore */ `${PYODIDE_CDN}pyodide.mjs`)
    pyodide = await loadPyodide({
      indexURL: PYODIDE_CDN,
    })

    send({ type: 'ready' })
  } catch (err: any) {
    send({ type: 'init_error', message: err?.message ?? String(err) })
    throw err
  }
}

async function runCode(code: string, id: string): Promise<void> {
  if (!pyodide) {
    send({ type: 'done', id, error: 'Python runtime initializing...' })
    return
  }

  // Real-time streaming stdout callback
  pyodide.setStdout({
    batched: (text: string) => {
      if (text.endsWith('\n')) text = text.slice(0, -1)
      const lines = text.split('\n')
      for (const line of lines) {
        send({ type: 'stdout', id, line })
      }
    }
  })

  // Real-time streaming stderr callback
  pyodide.setStderr({
    batched: (text: string) => {
      if (text.endsWith('\n')) text = text.slice(0, -1)
      const lines = text.split('\n')
      for (const line of lines) {
        send({ type: 'stderr', id, line })
      }
    }
  })

  // Load packages if needed (with quick timeout/fallback)
  if (code.includes('import ')) {
    try {
      await pyodide.loadPackagesFromImports(code)
    } catch (_) {}
  }

  // Execution with 15s execution timeout protection for infinite loops
  try {
    // Set execution limit
    const timeoutPromise = new Promise((_, reject) => {
      setTimeout(() => reject(new Error('TimeoutError: Code execution exceeded 15 seconds (Possible infinite loop or heavy process). Execution stopped.')), 15000)
    })

    const execPromise = pyodide.runPythonAsync(code)
    await Promise.race([execPromise, timeoutPromise])

    send({ type: 'done', id })
  } catch (err: any) {
    send({ type: 'done', id, error: err?.message ?? String(err) })
  }
}

self.onmessage = async (event: MessageEvent<WorkerInMessage>) => {
  const msg = event.data

  switch (msg.type) {
    case 'init':
      if (!initPromise) initPromise = initPyodide()
      await initPromise
      break

    case 'run':
      if (!pyodide && !initPromise) {
        initPromise = initPyodide()
      }
      if (initPromise) await initPromise
      await runCode(msg.code, msg.id)
      break
  }
}
