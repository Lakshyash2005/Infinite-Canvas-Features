import { useState, useEffect, useRef, useCallback } from 'react'
import { Search, FileCode2, X, CornerDownLeft } from 'lucide-react'
import { searchAll } from '../../utils/searchUtils'

export default function GlobalSearch({
  isOpen,
  onClose,
  query,
  onQueryChange,
  files,
  nodes,
  fileNodeMap,
  onResultSelect,
}) {
  const [results, setResults] = useState([])
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    const r = searchAll(query, files, nodes, fileNodeMap)
    setResults(r)
    setActiveIndex(0)
  }, [query, files, nodes, fileNodeMap])

  const handleKeyDown = useCallback((e) => {
    if (e.key === 'Escape') {
      onClose()
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
      return
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
      return
    }
    if (e.key === 'Enter' && results.length > 0) {
      e.preventDefault()
      onResultSelect(results[activeIndex])
      onClose()
    }
  }, [results, activeIndex, onClose, onResultSelect])

  if (!isOpen) return null

  return (
    <div className="sc-search-overlay" onClick={onClose}>
      <div className="sc-search" onClick={(e) => e.stopPropagation()}>
        <div className="sc-search__input-row">
          <Search size={16} />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search files and nodes..."
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {query && (
            <button className="sc-search__clear" onClick={() => onQueryChange('')} aria-label="Clear search">
              <X size={14} />
            </button>
          )}
          <kbd className="sc-search__esc">Esc</kbd>
        </div>

        {query && (
          <div className="sc-search__results">
            {results.length === 0 && (
              <div className="sc-search__no-results">
                No results for &ldquo;{query}&rdquo;
              </div>
            )}
            {results.map((result, index) => (
              <button
                key={result.id}
                className={`sc-search__result ${index === activeIndex ? 'sc-search__result--active' : ''}`}
                onClick={() => {
                  onResultSelect(result)
                  onClose()
                }}
                onMouseEnter={() => setActiveIndex(index)}
              >
                <FileCode2 size={14} className="sc-search__result-icon" />
                <div className="sc-search__result-info">
                  <span className="sc-search__result-name">{result.name}</span>
                  <span className="sc-search__result-path">{result.path}</span>
                </div>
                <span className="sc-search__result-badge">{result.category}</span>
                {index === activeIndex && (
                  <CornerDownLeft size={12} className="sc-search__result-enter" />
                )}
              </button>
            ))}
          </div>
        )}

        <div className="sc-search__footer">
          <span><kbd>↑↓</kbd> navigate</span>
          <span><kbd>↵</kbd> select</span>
          <span><kbd>esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}

