import { useEffect } from 'react'
import { VFSProvider } from './store/vfsStore'
import { SettingsProvider } from './store/settingsStore'
import { AppProvider, useApp } from './store/appStore'
import { useVFS } from './store/vfsStore'
import BottomNav from './components/BottomNav/BottomNav'
import FileTree from './components/FileTree/FileTree'
import Editor from './components/Editor/Editor'
import Runner from './components/Runner/Runner'
import LibraryPane from './components/LibraryPane/LibraryPane'
import Tutorials from './components/Tutorials/Tutorials'
import styles from './App.module.css'

// ── App shell that reads context ───────────────────────────────────────────

function AppShell() {
  const { activeTab, openFileId, setEditorContent, editorContent } = useApp()
  const { getNode } = useVFS()

  // When a file is opened, sync its content to editor state
  useEffect(() => {
    if (!openFileId) return
    const node = getNode(openFileId)
    if (node?.type === 'file' && node.content !== undefined) {
      setEditorContent(node.content)
    }
  }, [openFileId])

  return (
    <div className={styles.app}>
      {/* Header */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>🐍</span>
          <span className={styles.logoText}>skizo<span className={styles.logoAccent}>xc</span></span>
        </div>
        <div className={styles.headerRight}>
          <span className={styles.versionBadge}>AI Powered</span>
        </div>
      </header>

      {/* Main content area */}
      <main className={styles.main}>
        <div className={`${styles.panel} ${activeTab === 'files' ? styles.visible : styles.hidden}`} aria-hidden={activeTab !== 'files'}>
          <FileTree />
        </div>
        <div className={`${styles.panel} ${activeTab === 'editor' ? styles.visible : styles.hidden}`} aria-hidden={activeTab !== 'editor'}>
          <Editor />
        </div>
        <div className={`${styles.panel} ${activeTab === 'run' ? styles.visible : styles.hidden}`} aria-hidden={activeTab !== 'run'}>
          <Runner />
        </div>
        <div className={`${styles.panel} ${activeTab === 'library' ? styles.visible : styles.hidden}`} aria-hidden={activeTab !== 'library'}>
          <LibraryPane />
        </div>
        <div className={`${styles.panel} ${activeTab === 'tutorials' ? styles.visible : styles.hidden}`} aria-hidden={activeTab !== 'tutorials'}>
          <Tutorials />
        </div>
      </main>

      {/* Bottom nav */}
      <BottomNav />
    </div>
  )
}

// ── Root App with providers ────────────────────────────────────────────────

export default function App() {
  return (
    <SettingsProvider>
      <VFSProvider>
        <AppProvider>
          <AppShell />
        </AppProvider>
      </VFSProvider>
    </SettingsProvider>
  )
}
