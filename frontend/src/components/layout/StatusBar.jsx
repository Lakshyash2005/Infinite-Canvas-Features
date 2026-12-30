import { Circle } from 'lucide-react'
import { getRepositoryInfo } from '../../services/codebaseService'

const repositoryInfo = getRepositoryInfo()

export default function StatusBar({ nodeCount, edgeCount, zoom, selectedNode }) {
  return (
    <footer className="sc-statusbar">
      <div className="sc-statusbar__left">
        <span className="sc-statusbar__item">
          <Circle size={6} className="sc-statusbar__dot" />
          {repositoryInfo.name}
        </span>
        <span className="sc-statusbar__divider">|</span>
        <span className="sc-statusbar__item">{nodeCount} nodes</span>
        <span className="sc-statusbar__divider">|</span>
        <span className="sc-statusbar__item">{edgeCount} connections</span>
      </div>
      <div className="sc-statusbar__right">
        {selectedNode && (
          <>
            <span className="sc-statusbar__item sc-statusbar__item--selected">
              {selectedNode.data?.title}
            </span>
            <span className="sc-statusbar__divider">|</span>
          </>
        )}
        <span className="sc-statusbar__item">{Math.round(zoom * 100)}%</span>
        <span className="sc-statusbar__divider">|</span>
        <span className="sc-statusbar__item sc-statusbar__item--ready">
          <Circle size={6} className="sc-statusbar__dot sc-statusbar__dot--ready" />
          Ready
        </span>
      </div>
    </footer>
  )
}
