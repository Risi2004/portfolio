import { useEffect } from 'react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4500);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const icons = {
    success: <CheckCircle className="toast-icon text-emerald-400" size={20} />,
    error: <AlertCircle className="toast-icon text-rose-400" size={20} />,
    info: <Info className="toast-icon text-cyan-400" size={20} />,
  };

  return (
    <div className={`toast-notification toast-${toast.type || 'info'}`} role="status" aria-live="polite">
      <div className="toast-content">
        {icons[toast.type || 'info']}
        <div className="toast-text">
          <p className="toast-title">{toast.title}</p>
          {toast.message && <p className="toast-desc">{toast.message}</p>}
        </div>
      </div>
      <button onClick={onClose} className="toast-close" aria-label="Close notification">
        <X size={16} />
      </button>
    </div>
  );
}
