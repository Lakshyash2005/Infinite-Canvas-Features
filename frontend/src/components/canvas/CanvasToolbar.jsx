import { Maximize, Focus, RotateCcw, Plus, Trash2 } from 'lucide-react'

export default function CanvasToolbar({
  onFitView,
  onFocusSelected,
  onResetGraph,
  onAddNode,
  onDeleteSelected,
  hasSelection,
}) {
  return (
    <div className="sc-canvas-toolbar">
      <button className="sc-canvas-toolbar__btn" onClick={onFitView} title="Fit to view">
        <Maximize size={14} />
      </button>
      <button
        className="sc-canvas-toolbar__btn"
        onClick={onFocusSelected}
        disabled={!hasSelection}
        title="Focus selected node"
      >
        <Focus size={14} />
      </button>
      <div className="sc-canvas-toolbar__divider" />
      <button className="sc-canvas-toolbar__btn" onClick={onAddNode} title="Add a node">
        <Plus size={14} />
      </button>
      <button
        className="sc-canvas-toolbar__btn sc-canvas-toolbar__btn--danger"
        onClick={onDeleteSelected}
        disabled={!hasSelection}
        title="Delete selected"
      >
        <Trash2 size={14} />
      </button>
      <div className="sc-canvas-toolbar__divider" />
      <button className="sc-canvas-toolbar__btn" onClick={onResetGraph} title="Reset to demo graph">
        <RotateCcw size={14} />
      </button>
    </div>
  )
}

