import { useState, useMemo } from 'react'
import {
  Folder, FolderOpen, FileCode2, FileJson, FileText,
  File, ChevronRight, ChevronDown, Search,
} from 'lucide-react'
import { filterFiles } from '../../utils/searchUtils'
import { getRepositoryInfo } from '../../services/codebaseService'

const repositoryInfo = getRepositoryInfo()

function getFileIcon(file) {
  if (file.type === 'folder') return null // handled by chevron
  const name = file.name.toLowerCase()
  if (name.endsWith('.jsx') || name.endsWith('.js')) return <FileCode2 size={14} />
  if (name.endsWith('.json')) return <FileJson size={14} />
  if (name.endsWith('.md')) return <FileText size={14} />
  return <File size={14} />
}

export default function FileExplorer({
  files,
  selectedFile,
  onFileClick,
}) {
  const [localSearch, setLocalSearch] = useState('')
  const [collapsed, setCollapsed] = useState(new Set())

  // Count only actual files (not folders) for the footer summary
  const fileCount = useMemo(
    () => files.filter((f) => f.type === 'file').length,
    [files]
  )

  const filteredFiles = useMemo(
    () => filterFiles(files, localSearch),
    [files, localSearch]
  )

  const toggleFolder = (folderId) => {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(folderId)) {
        next.delete(folderId)
      } else {
        next.add(folderId)
      }
      return next
    })
  }

  // Determine visible files based on collapsed state
  const visibleFiles = useMemo(() => {
    const hiddenParents = new Set()

    // Walk through and find which folders are collapsed
    for (const file of filteredFiles) {
      if (file.type === 'folder' && collapsed.has(file.id)) {
        hiddenParents.add(file.id)
      }
    }

    return filteredFiles.filter((file) => {
      // Check if any ancestor is collapsed
      let parentId = file.parent
      while (parentId) {
        if (hiddenParents.has(parentId)) return false
        const parent = filteredFiles.find((f) => f.id === parentId)
        parentId = parent?.parent
      }
      return true
    })
  }, [filteredFiles, collapsed])

  return (
    <aside className="sc-explorer">
      <div className="sc-explorer__header">
        <span className="sc-label">EXPLORER</span>
      </div>

      <div className="sc-explorer__search">
        <Search size={12} />
        <input
          type="text"
          placeholder="Filter files..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
        />
      </div>

      <div className="sc-explorer__title">Project files</div>

      <div className="sc-explorer__list">
        {visibleFiles.length === 0 && (
          <div className="sc-explorer__empty">No matching files</div>
        )}
        {visibleFiles.map((file) => (
          <button
            key={file.id}
            className={`sc-explorer__item ${
              selectedFile === file.name ? 'sc-explorer__item--selected' : ''
            } ${file.type === 'folder' ? 'sc-explorer__item--folder' : ''}`}
            style={{ paddingLeft: `${12 + file.depth * 16}px` }}
            onClick={() => {
              if (file.type === 'folder') {
                toggleFolder(file.id)
              } else {
                onFileClick(file.name)
              }
            }}
          >
            {file.type === 'folder' ? (
              <>
                <span className="sc-explorer__chevron">
                  {collapsed.has(file.id) ? <ChevronRight size={12} /> : <ChevronDown size={12} />}
                </span>
                <span className="sc-explorer__folder-icon">
                  {collapsed.has(file.id) ? <Folder size={14} /> : <FolderOpen size={14} />}
                </span>
              </>
            ) : (
              <span className="sc-explorer__file-icon">
                {getFileIcon(file)}
              </span>
            )}
            <span className="sc-explorer__name">{file.name}</span>
          </button>
        ))}
      </div>

      <div className="sc-explorer__footer">
        <span className="sc-label">REPOSITORY</span>
        <div className="sc-explorer__repo-status">
          <span className="sc-explorer__repo-dot" />
          {repositoryInfo.name}
        </div>
        <div className="sc-explorer__repo-note">
          {fileCount} files · {repositoryInfo.description}
        </div>
      </div>
    </aside>
  )
}
