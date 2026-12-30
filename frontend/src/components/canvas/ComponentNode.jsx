import { Handle, Position } from '@xyflow/react'
import { FileCode2 } from 'lucide-react'

export default function ComponentNode({ data, selected }) {
  return (
    <div className={`sc-node sc-node--component ${selected ? 'sc-node--selected' : ''}`}>
      <Handle type="target" position={Position.Top} className="sc-handle" />
      <div className="sc-node__header">
        <span className="sc-node__icon sc-node__icon--component"><FileCode2 size={12} /></span>
        <span className="sc-node__badge">{data.category}</span>
      </div>
      <div className="sc-node__title">{data.title}</div>
      <div className="sc-node__desc">{data.description}</div>
      {data.connections > 0 && (
        <div className="sc-node__meta">{data.connections} connections</div>
      )}
      <Handle type="source" position={Position.Bottom} className="sc-handle" />
    </div>
  )
}
