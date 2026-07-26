import { useState, useMemo } from 'react'
import { LIBRARY_DATA, CATEGORIES, type LibEntry, type LibFunction } from '../../data/libraryData'
import { useApp } from '../../store/appStore'
import styles from './LibraryPane.module.css'

// ── Function card ──────────────────────────────────────────────────────────

function FuncCard({ fn }: { fn: LibFunction }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(fn.example).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className={styles.funcCard}>
      <div className={styles.funcHeader}>
        <code className={styles.funcName}>{fn.name}</code>
        <button className={styles.copyBtn} onClick={copy} aria-label="Copy example">
          {copied ? '✓' : '⎘'}
        </button>
      </div>
      <code className={styles.funcSig}>{fn.signature}</code>
      <p className={styles.funcDesc}>{fn.description}</p>
      <code className={styles.funcExample}>{fn.example}</code>
    </div>
  )
}

// ── Library detail modal ───────────────────────────────────────────────────

function LibraryDetail({ lib, onClose }: { lib: LibEntry; onClose: () => void }) {
  const { loadCodeSnippet } = useApp()

  const handleLoadSnippet = () => {
    loadCodeSnippet(lib.quickSnippet)
    onClose()
  }

  return (
    <div className={styles.modal} onClick={onClose}>
      <div className={styles.modalSheet} onClick={(e) => e.stopPropagation()}>
        {/* Handle bar */}
        <div className={styles.handleBar} />

        {/* Modal header */}
        <div className={styles.modalHeader}>
          <span className={styles.modalIcon}>{lib.icon}</span>
          <div className={styles.modalTitleGroup}>
            <h2 className={styles.modalTitle}>{lib.name}</h2>
            <p className={styles.modalTagline}>{lib.tagline}</p>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">✕</button>
        </div>

        <div className={styles.modalBody}>
          {/* Description */}
          <p className={styles.modalDesc}>{lib.description}</p>

          {/* Install */}
          <div className={styles.installBox}>
            <span className={styles.installLabel}>Install</span>
            <code className={styles.installCmd}>{lib.installCommand}</code>
            {lib.pyodideAvailable && (
              <span className="badge badge-green">✓ Available in Pyodide</span>
            )}
          </div>

          {/* Quick snippet */}
          <div className={styles.snippetSection}>
            <div className={styles.snippetHeader}>
              <span className={styles.snippetTitle}>Quick Start Snippet</span>
              <button className="btn btn-primary" style={{ padding: '6px 14px', fontSize: 13 }} onClick={handleLoadSnippet}>
                📝 Load in Editor
              </button>
            </div>
            <pre className={styles.snippetCode}>{lib.quickSnippet}</pre>
          </div>

          {/* Functions */}
          <h3 className={styles.funcsTitle}>Key Functions</h3>
          <div className={styles.funcsList}>
            {lib.functions.map((fn) => (
              <FuncCard key={fn.name} fn={fn} />
            ))}
          </div>

          {/* Docs link */}
          <a
            href={lib.docsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.docsLink}
          >
            📖 Official Documentation ↗
          </a>
        </div>
      </div>
    </div>
  )
}

// ── Library card ───────────────────────────────────────────────────────────

function LibCard({ lib, onClick }: { lib: LibEntry; onClick: () => void }) {
  return (
    <button className={styles.card} onClick={onClick} style={{ '--lib-color': lib.color } as React.CSSProperties}>
      <div className={styles.cardIconWrap} style={{ background: `${lib.color}18` }}>
        <span className={styles.cardIcon}>{lib.icon}</span>
      </div>
      <div className={styles.cardBody}>
        <div className={styles.cardTop}>
          <span className={styles.cardName}>{lib.name}</span>
          {lib.pyodideAvailable && (
            <span className={styles.pyodideBadge} title="Available offline in Pyodide">🟢</span>
          )}
        </div>
        <p className={styles.cardTagline}>{lib.tagline}</p>
        <div className={styles.cardMeta}>
          <span className={styles.funcCount}>{lib.functions.length} functions</span>
          <span className={styles.arrowIcon}>→</span>
        </div>
      </div>
    </button>
  )
}

// ── Main LibraryPane ───────────────────────────────────────────────────────

export default function LibraryPane() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [selected, setSelected] = useState<LibEntry | null>(null)

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()
    return LIBRARY_DATA.filter((lib) => {
      const matchCat = category === 'all' || lib.category === category
      const matchSearch = !q || lib.name.toLowerCase().includes(q) || lib.tagline.toLowerCase().includes(q) || lib.description.toLowerCase().includes(q)
      return matchCat && matchSearch
    })
  }, [search, category])

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <div>
            <h1 className={styles.title}>Library Guide</h1>
            <p className={styles.subtitle}>{LIBRARY_DATA.length} Python libraries · tap to explore</p>
          </div>
          <span className={styles.headerEmoji}>📚</span>
        </div>

        {/* Search */}
        <div className={styles.searchWrap}>
          <span className={styles.searchIcon}>🔍</span>
          <input
            className={styles.searchInput}
            type="search"
            placeholder="Search libraries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className={styles.clearSearch} onClick={() => setSearch('')} aria-label="Clear search">✕</button>
          )}
        </div>

        {/* Category filter */}
        <div className={styles.categoryRow}>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`${styles.catBtn} ${category === cat.id ? styles.catActive : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <div className={styles.grid}>
        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>🔍</div>
            <p>No libraries match "{search}"</p>
          </div>
        ) : (
          filtered.map((lib) => (
            <LibCard key={lib.id} lib={lib} onClick={() => setSelected(lib)} />
          ))
        )}
      </div>

      {/* Detail modal */}
      {selected && (
        <LibraryDetail lib={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
