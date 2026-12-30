import {
  ArrowDownLeft, ArrowUpRight, X, FileCode2,
  ExternalLink,
} from 'lucide-react'
import { countIncoming, countOutgoing, getConnectedNodes } from '../../utils/graphUtils'

export default function Inspector({
  selectedNode,
  edges,
  nodes,
  onNodeNavigate,
  onClose,
}) {
  if (!selectedNode) {
    return (
      <aside className="sc-inspector">
        <div className="sc-inspector__header">
          <span className="sc-label">INSPECTOR</span>
          <button className="sc-inspector__close" onClick={onClose} title="Close inspector" aria-label="Close inspector">
            <X size={14} />
          </button>
        </div>
        <div className="sc-inspector__empty">
          <FileCode2 size={32} className="sc-inspector__empty-icon" />
          <p>Select a node</p>
          <span>Click a node on the canvas or a file in the explorer to inspect its details</span>
        </div>
      </aside>
    )
  }

  const { data } = selectedNode
  const incoming = countIncoming(edges, selectedNode.id)
  const outgoing = countOutgoing(edges, selectedNode.id)
  const connected = getConnectedNodes(edges, nodes, selectedNode.id)

  return (
    <aside className="sc-inspector">
      <div className="sc-inspector__header">
        <span className="sc-label">INSPECTOR</span>
        <button className="sc-inspector__close" onClick={onClose} title="Close inspector" aria-label="Close inspector">
          <X size={14} />
        </button>
      </div>

      <div className="sc-inspector__name">{data.title}</div>
      <div className="sc-inspector__path">{data.path || data.title}</div>
      <span className="sc-inspector__badge">{data.category}</span>

      <div className="sc-inspector__section">
        <span className="sc-label">OVERVIEW</span>
        <div className="sc-inspector__row">
          <span>Language</span>
          <strong>{data.language || 'JavaScript'}</strong>
        </div>
        <div className="sc-inspector__row">
          <span>Type</span>
          <strong>{data.category}</strong>
        </div>
        <div className="sc-inspector__row">
          <span>Description</span>
          <strong>{data.description}</strong>
        </div>
      </div>

      <div className="sc-inspector__section">
        <span className="sc-label">CONNECTIONS</span>
        <div className="sc-inspector__connections-summary">
          <div className="sc-inspector__conn-stat">
            <ArrowDownLeft size={12} />
            <span>{incoming} incoming</span>
          </div>
          <div className="sc-inspector__conn-stat">
            <ArrowUpRight size={12} />
            <span>{outgoing} outgoing</span>
          </div>
        </div>

        {connected.length > 0 && (
          <div className="sc-inspector__conn-list">
            {connected.map((c) => (
              <button
                key={c.node.id}
                className="sc-inspector__conn-item"
                onClick={() => onNodeNavigate(c.node.id)}
                title={`Navigate to ${c.node.data.title}`}
              >
                <span className={`sc-inspector__conn-dir ${
                  c.direction === 'incoming' ? 'sc-inspector__conn-dir--in' : 'sc-inspector__conn-dir--out'
                }`}>
                  {c.direction === 'incoming' ? <ArrowDownLeft size={10} /> : <ArrowUpRight size={10} />}
                </span>
                <span className="sc-inspector__conn-name">{c.node.data.title}</span>
                <span className="sc-inspector__conn-label">{c.label}</span>
                <ExternalLink size={10} className="sc-inspector__conn-go" />
              </button>
            ))}
          </div>
        )}

        {connected.length === 0 && (
          <div className="sc-inspector__conn-empty">No connections</div>
        )}
      </div>

      <div className="sc-inspector__section">
        <span className="sc-label">AI INSIGHT</span>
        <div className="sc-inspector__insight">
          <span className="sc-inspector__insight-demo">Demo</span>
          {data.title} is a {data.category.toLowerCase()} that {data.description.toLowerCase()}.
          {incoming > 0 && ` It receives ${incoming} incoming connection${incoming > 1 ? 's' : ''}.`}
          {outgoing > 0 && ` It provides ${outgoing} outgoing connection${outgoing > 1 ? 's' : ''}.`}
        </div>
      </div>

      <div className="sc-inspector__section">
        <span className="sc-label">CODE PREVIEW</span>
        <div className="sc-inspector__code-placeholder">
          <FileCode2 size={16} />
          <span>Code preview available when connected to a repository</span>
        </div>
      </div>
    </aside>
  )
}
