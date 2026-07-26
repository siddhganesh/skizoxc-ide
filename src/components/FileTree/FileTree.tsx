import { useState, useRef } from 'react'
import { useVFS, type VFSNode } from '../../store/vfsStore'
import { useApp } from '../../store/appStore'
import styles from './FileTree.module.css'

// ── Icons ──────────────────────────────────────────────────────────────────

function FolderIcon({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      {open
        ? <path d="M20 6H12l-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2z"/>
        : <path d="M10 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>
      }
    </svg>
  )
}

function FileIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="16" y1="13" x2="8" y2="13"/>
      <line x1="16" y1="17" x2="8" y2="17"/>
      <polyline points="10 9 9 9 8 9"/>
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  )
}

function TrashIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="3 6 5 6 21 6"/>
      <path d="M19 6l-1 14H6L5 6"/>
      <path d="M10 11v6"/><path d="M14 11v6"/>
      <path d="M9 6V4h6v2"/>
    </svg>
  )
}

// ── File node ──────────────────────────────────────────────────────────────

interface NodeProps {
  node: VFSNode
  depth: number
}

function TreeNode({ node, depth }: NodeProps) {
  const { getChildren, deleteNode, renameNode, getNode } = useVFS()
  const { openFile, openFileId } = useApp()
  const [isOpen, setIsOpen] = useState(node.id === 'folder-examples' ? false : true)
  const [isRenaming, setIsRenaming] = useState(false)
  const [renameValue, setRenameValue] = useState(node.name)
  const [showActions, setShowActions] = useState(false)
  const renameRef = useRef<HTMLInputElement>(null)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const children = node.type === 'folder' ? getChildren(node.id) : []
  const isActive = node.id === openFileId && node.type === 'file'

  const handleClick = () => {
    if (node.type === 'folder') {
      setIsOpen((o) => !o)
    } else {
      openFile(node.id)
    }
  }

  const handleLongPress = () => {
    setShowActions(true)
  }

  const handleTouchStart = () => {
    timerRef.current = setTimeout(handleLongPress, 500)
  }

  const handleTouchEnd = () => {
    if (timerRef.current) clearTimeout(timerRef.current)
  }

  const startRename = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsRenaming(true)
    setShowActions(false)
    setTimeout(() => renameRef.current?.select(), 50)
  }

  const commitRename = async () => {
    const trimmed = renameValue.trim()
    if (trimmed && trimmed !== node.name) {
      await renameNode(node.id, trimmed)
    }
    setIsRenaming(false)
  }

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation()
    if (confirm(`Delete "${node.name}"?${node.type === 'folder' ? ' All contents will be removed.' : ''}`)) {
      await deleteNode(node.id)
    }
    setShowActions(false)
  }

  const fileExt = node.name.split('.').pop() ?? ''
  const isJson = fileExt === 'json'
  const isMd = fileExt === 'md'

  return (
    <li className={styles.item}>
      <div
        className={`${styles.row} ${isActive ? styles.active : ''}`}
        style={{ paddingLeft: `${depth * 16 + 12}px` }}
        onClick={handleClick}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onMouseEnter={() => setShowActions(true)}
        onMouseLeave={() => setShowActions(false)}
      >
        {/* Expand chevron for folders */}
        {node.type === 'folder' && (
          <span className={`${styles.chevron} ${isOpen ? styles.chevronOpen : ''}`}>
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5l8 7-8 7"/>
            </svg>
          </span>
        )}

        {/* Icon */}
        <span className={`${styles.nodeIcon} ${node.type === 'folder' ? styles.folderIcon : ''}`}>
          {node.type === 'folder'
            ? <FolderIcon open={isOpen} />
            : <FileIcon />
          }
        </span>

        {/* Name / Rename input */}
        {isRenaming ? (
          <input
            ref={renameRef}
            className={styles.renameInput}
            value={renameValue}
            onChange={(e) => setRenameValue(e.target.value)}
            onBlur={commitRename}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitRename()
              if (e.key === 'Escape') { setIsRenaming(false); setRenameValue(node.name) }
            }}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className={styles.name} onDoubleClick={startRename}>
            {node.name}
          </span>
        )}

        {/* Action buttons */}
        {showActions && !isRenaming && (
          <div className={styles.actions} onClick={(e) => e.stopPropagation()}>
            <button className={styles.actionBtn} onClick={startRename} aria-label="Rename">
              ✏️
            </button>
            <button className={`${styles.actionBtn} ${styles.deleteBtn}`} onClick={handleDelete} aria-label="Delete">
              <TrashIcon />
            </button>
          </div>
        )}
      </div>

      {/* Children */}
      {node.type === 'folder' && isOpen && children.length > 0 && (
        <ul className={styles.children}>
          {[...children]
            .sort((a, b) => {
              if (a.type === b.type) return a.name.localeCompare(b.name)
              return a.type === 'folder' ? -1 : 1
            })
            .map((child) => (
              <TreeNode key={child.id} node={child} depth={depth + 1} />
            ))}
        </ul>
      )}

      {node.type === 'folder' && isOpen && children.length === 0 && (
        <div className={styles.emptyFolder} style={{ paddingLeft: `${(depth + 1) * 16 + 12}px` }}>
          empty folder
        </div>
      )}
    </li>
  )
}

// ── Main FileTree ──────────────────────────────────────────────────────────

export default function FileTree() {
  const { nodes, loaded, getRootNodes, createFile, createFolder } = useVFS()
  const [showNewInput, setShowNewInput] = useState<'file' | 'folder' | null>(null)
  const [newName, setNewName] = useState('')
  const newInputRef = useRef<HTMLInputElement>(null)

  const rootNodes = getRootNodes()

  const handleCreate = async () => {
    const trimmed = newName.trim()
    if (!trimmed) { setShowNewInput(null); return }

    if (showNewInput === 'file') {
      const name = trimmed.endsWith('.py') ? trimmed : `${trimmed}.py`
      await createFile(name, null, `# ${name}\n\n`)
    } else if (showNewInput === 'folder') {
      await createFolder(trimmed, null)
    }
    setNewName('')
    setShowNewInput(null)
  }

  const openNew = (type: 'file' | 'folder') => {
    setShowNewInput(type)
    setNewName('')
    setTimeout(() => newInputRef.current?.focus(), 50)
  }

  if (!loaded) {
    return (
      <div className={styles.loading}>
        <div className="spinner" />
        <span>Loading files...</span>
      </div>
    )
  }

  return (
    <div className={styles.container}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerTitle}>
          <span className={styles.headerIcon}>📁</span>
          <span>Explorer</span>
          <span className={styles.fileCount}>{Object.values(nodes).filter(n => n.type === 'file').length}</span>
        </div>
        <div className={styles.headerActions}>
          <button className={styles.headerBtn} onClick={() => openNew('file')} aria-label="New file">
            <PlusIcon /> <span>File</span>
          </button>
          <button className={styles.headerBtn} onClick={() => openNew('folder')} aria-label="New folder">
            <PlusIcon /> <span>Folder</span>
          </button>
        </div>
      </div>

      {/* New item input */}
      {showNewInput && (
        <div className={styles.newInput}>
          <span className={styles.newInputIcon}>
            {showNewInput === 'file' ? '📄' : '📁'}
          </span>
          <input
            ref={newInputRef}
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={showNewInput === 'file' ? 'filename.py' : 'folder name'}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleCreate()
              if (e.key === 'Escape') { setShowNewInput(null); setNewName('') }
            }}
            onBlur={handleCreate}
          />
        </div>
      )}

      {/* Tree */}
      <div className={styles.tree}>
        {rootNodes.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>📂</div>
            <p>No files yet</p>
            <p className={styles.emptyHint}>Create a file to get started</p>
          </div>
        ) : (
          <ul className={styles.root}>
            {[...rootNodes]
              .sort((a, b) => {
                if (a.type === b.type) return a.name.localeCompare(b.name)
                return a.type === 'folder' ? -1 : 1
              })
              .map((node) => (
                <TreeNode key={node.id} node={node} depth={0} />
              ))}
          </ul>
        )}
      </div>

      {/* Footer info */}
      <div className={styles.footer}>
        <span>💡 Double-tap to rename · Long-press for actions</span>
      </div>
    </div>
  )
}
