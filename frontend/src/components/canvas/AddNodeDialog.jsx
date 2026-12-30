import { useState } from 'react'
import { X } from 'lucide-react'

const NODE_TYPES = [
  { value: 'componentNode', label: 'Component', category: 'COMPONENT' },
  { value: 'serviceNode', label: 'Service', category: 'SERVICE' },
  { value: 'hookNode', label: 'Hook', category: 'HOOK' },
  { value: 'utilNode', label: 'Utility', category: 'UTILITY' },
  { value: 'fileNode', label: 'File', category: 'FILE' },
  { value: 'configNode', label: 'Config', category: 'CONFIG' },
]

export default function AddNodeDialog({ isOpen, onClose, onAdd }) {
  const [name, setName] = useState('')
  const [nodeType, setNodeType] = useState('componentNode')
  const [description, setDescription] = useState('')

  if (!isOpen) return null

  const selectedType = NODE_TYPES.find((t) => t.value === nodeType)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) return
    onAdd({
      name: name.trim(),
      type: nodeType,
      category: selectedType.category,
      description: description.trim() || `${selectedType.label} module`,
    })
    setName('')
    setDescription('')
    setNodeType('componentNode')
    onClose()
  }

  return (
    <div className="sc-dialog-overlay" onClick={onClose}>
      <div className="sc-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="sc-dialog__header">
          <span>Add Node</span>
          <button className="sc-dialog__close" onClick={onClose} aria-label="Close">
            <X size={14} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="sc-dialog__form">
          <label className="sc-dialog__label">
            <span>Name</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. UserService.js"
              autoFocus
            />
          </label>
          <label className="sc-dialog__label">
            <span>Type</span>
            <select value={nodeType} onChange={(e) => setNodeType(e.target.value)}>
              {NODE_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </label>
          <label className="sc-dialog__label">
            <span>Description</span>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Short description..."
            />
          </label>
          <div className="sc-dialog__actions">
            <button type="button" className="sc-dialog__btn sc-dialog__btn--secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="sc-dialog__btn sc-dialog__btn--primary" disabled={!name.trim()}>
              Add Node
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

