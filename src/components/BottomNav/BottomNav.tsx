import { useApp, type AppTab } from '../../store/appStore'
import { useSettings } from '../../store/settingsStore'
import styles from './BottomNav.module.css'

// ── Icons ──────────────────────────────────────────────────────────────────

function FilesIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>
    </svg>
  )
}

function EditorIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  )
}

function RunIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={active ? 0 : 2} strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3"/>
    </svg>
  )
}

function LibraryIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
    </svg>
  )
}

function TutorialsIcon({ active }: { active: boolean }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={active ? 2.5 : 2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
    </svg>
  )
}

// ── Tabs config ────────────────────────────────────────────────────────────

const TABS: { id: AppTab; label: string; Icon: React.FC<{ active: boolean }> }[] = [
  { id: 'files',     label: 'Files',   Icon: FilesIcon },
  { id: 'editor',   label: 'Code',    Icon: EditorIcon },
  { id: 'run',      label: 'Run',     Icon: RunIcon },
  { id: 'library',  label: 'Docs',    Icon: LibraryIcon },
  { id: 'tutorials',label: 'Learn',   Icon: TutorialsIcon },
]

// ── Component ──────────────────────────────────────────────────────────────

export default function BottomNav() {
  const { activeTab, setActiveTab, pyodideStatus } = useApp()
  const { theme, toggleTheme } = useSettings()

  return (
    <nav className={styles.nav} role="navigation" aria-label="Main navigation">
      <div className={styles.tabs}>
        {TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id
          const isRun = id === 'run'
          const isRunning = isRun && pyodideStatus === 'running'

          return (
            <button
              key={id}
              className={`${styles.tab} ${isActive ? styles.active : ''} ${isRun ? styles.runTab : ''}`}
              onClick={() => setActiveTab(id)}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
            >
              <span className={`${styles.icon} ${isRunning ? styles.pulsing : ''}`}>
                <Icon active={isActive} />
                {isRunning && <span className={styles.runningDot} />}
              </span>
              <span className={styles.label}>{label}</span>
              {isActive && <span className={styles.activePill} />}
            </button>
          )
        })}
      </div>

      <button
        className={styles.themeToggle}
        onClick={toggleTheme}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
      >
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </nav>
  )
}
