import { createContext, useContext, useState, useCallback, useRef } from 'react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [msg, setMsg] = useState('');
  const [visible, setVisible] = useState(false);
  const timerRef = useRef(null);

  const toast = useCallback((message) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setMsg(message);
    setVisible(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setVisible(true);
        timerRef.current = setTimeout(() => {
          setVisible(false);
        }, 5000);
      });
    });
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        className={`toast ${visible ? 'visible' : 'hidden'}`}
        role="status"
        aria-live="polite"
      >
        {msg}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
