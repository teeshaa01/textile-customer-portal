import { createContext, useCallback, useMemo, useState } from 'react';
import ToastNotification from '../components/common/ToastNotification';

export const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    ({ type = 'info', title, message, duration = 4500 }) => {
      const id = `toast_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, type, title, message }]);

      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
      return id;
    },
    [dismissToast]
  );

  const value = useMemo(
    () => ({
      showToast,
      dismissToast,
      success: (message, title = 'Success') =>
        showToast({ type: 'success', title, message }),
      error: (message, title = 'Error') =>
        showToast({ type: 'error', title, message }),
      info: (message, title = 'Notice') =>
        showToast({ type: 'info', title, message }),
      warning: (message, title = 'Warning') =>
        showToast({ type: 'warning', title, message }),
    }),
    [showToast, dismissToast]
  );

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastNotification toasts={toasts} onDismiss={dismissToast} />
    </ToastContext.Provider>
  );
}
