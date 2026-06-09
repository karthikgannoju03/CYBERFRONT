import { memo } from 'react';
import { useToast } from '../../context/ToastContext';
import '../../styles/toast.css';

function ToastContainer() {
  const { toasts } = useToast();

  if (!toasts.length) return null;

  return (
    <div className="toast-container" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`toast toast--${toast.type}`}>
          {toast.message}
        </div>
      ))}
    </div>
  );
}

export default memo(ToastContainer);
