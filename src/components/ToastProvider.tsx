import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import './Toast.css';

type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  duration?: number; // ms
}

interface ToastContextValue {
  show: (toast: Omit<ToastItem, 'id'>) => void;
  success: (message: string, opts?: Partial<Omit<ToastItem, 'id' | 'type' | 'message'>>) => void;
  error: (message: string, opts?: Partial<Omit<ToastItem, 'id' | 'type' | 'message'>>) => void;
  warning: (message: string, opts?: Partial<Omit<ToastItem, 'id' | 'type' | 'message'>>) => void;
  info: (message: string, opts?: Partial<Omit<ToastItem, 'id' | 'type' | 'message'>>) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
};

function ToastItemView({ item, onDismiss }: { item: ToastItem; onDismiss: (id: string) => void }) {
  const { id, type, message } = item;
  return (
    <div className={`toast ${type}`} role="status" aria-live="polite">
      <div className="toast-icon">
        {type === 'success' && '✓'}
        {type === 'error' && '✕'}
        {type === 'warning' && '⚠'}
        {type === 'info' && 'ℹ'}
      </div>
      <div className="toast-content">
        <div className="toast-message">{message}</div>
      </div>
      <button className="toast-close" onClick={() => onDismiss(id)} aria-label="Dismiss">
        ×
      </button>
    </div>
  );
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const show = useCallback<ToastContextValue['show']>((toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const duration = toast.duration ?? 3500;
    const item: ToastItem = { id, ...toast } as ToastItem;
    setItems((prev) => [...prev, item]);
    if (duration > 0) {
      setTimeout(() => dismiss(id), duration);
    }
  }, [dismiss]);

  const api = useMemo<ToastContextValue>(() => ({
    show,
    success: (message, opts) => show({ type: 'success', message, ...opts }),
    error: (message, opts) => show({ type: 'error', message, ...opts }),
    warning: (message, opts) => show({ type: 'warning', message, ...opts }),
    info: (message, opts) => show({ type: 'info', message, ...opts }),
  }), [show]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      <div className="toast-container" aria-live="polite" aria-relevant="additions">
        {items.map((t) => (
          <ToastItemView key={t.id} item={t} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}
