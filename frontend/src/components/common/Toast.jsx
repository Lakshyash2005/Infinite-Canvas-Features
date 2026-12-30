import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react'

const icons = {
  success: <CheckCircle2 size={14} />,
  error: <AlertCircle size={14} />,
  info: <Info size={14} />,
}

export default function ToastContainer({ toasts, onDismiss }) {
  if (toasts.length === 0) return null

  return (
    <div className="sc-toast-container">
      {toasts.map((toast) => (
        <div key={toast.id} className={`sc-toast sc-toast--${toast.type}`}>
          <span className="sc-toast__icon">{icons[toast.type] || icons.info}</span>
          <span className="sc-toast__message">{toast.message}</span>
          <button className="sc-toast__close" onClick={() => onDismiss(toast.id)} aria-label="Dismiss">
            <X size={12} />
          </button>
        </div>
      ))}
    </div>
  )
}

