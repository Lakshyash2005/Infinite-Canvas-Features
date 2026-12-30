import { Search, Sparkles, GitBranch, Settings, PanelLeftClose, PanelRightClose } from 'lucide-react'
import { getRepositoryInfo } from '../../services/codebaseService'

const repositoryInfo = getRepositoryInfo()

export default function TopBar({
  searchQuery,
  onSearchChange,
  onSearchFocus,
  onAIClick,
  onToggleLeft,
  onToggleRight,
  leftOpen,
  rightOpen,
}) {
  return (
    <header className="sc-topbar">
      <div className="sc-topbar__left">
        <button
          className="sc-topbar__sidebar-toggle"
          onClick={onToggleLeft}
          title={leftOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-label={leftOpen ? 'Collapse sidebar' : 'Expand sidebar'}
        >
          <PanelLeftClose size={16} />
        </button>
        <div className="sc-topbar__brand">
          <span className="sc-topbar__logo">◈</span>
          <span className="sc-topbar__name">Spatial<span className="sc-topbar__name-accent">Code</span></span>
        </div>
        <div className="sc-topbar__project">
          <GitBranch size={12} />
          <span>{repositoryInfo.name}</span>
          <span className="sc-topbar__branch">{repositoryInfo.branch}</span>
          <span className="sc-topbar__status-dot" title="Demo mode" />
        </div>
      </div>

      <div className="sc-topbar__center">
        <div className="sc-topbar__search" onClick={onSearchFocus}>
          <Search size={14} />
          <input
            type="text"
            placeholder="Search files and nodes..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={onSearchFocus}
          />
          <kbd className="sc-topbar__kbd">Ctrl K</kbd>
        </div>
      </div>

      <div className="sc-topbar__right">
        <button className="sc-topbar__ai-btn" onClick={onAIClick} title="AI Assistant">
          <Sparkles size={14} />
          <span>AI Assistant</span>
        </button>
        <button
          className="sc-topbar__icon-btn"
          onClick={onToggleRight}
          title={rightOpen ? 'Collapse inspector' : 'Expand inspector'}
          aria-label={rightOpen ? 'Collapse inspector' : 'Expand inspector'}
        >
          <PanelRightClose size={16} />
        </button>
        <button className="sc-topbar__icon-btn" title="Settings" aria-label="Settings">
          <Settings size={16} />
        </button>
      </div>
    </header>
  )
}
