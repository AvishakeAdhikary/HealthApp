import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { X, CheckCircle, AlertCircle, AlertTriangle, Info } from 'lucide-react';
import { cn } from '@/utils/cn';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  title: string;
  message?: string;
  duration?: number;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface ToastState {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => string;
  removeToast: (id: string) => void;
  clearToasts: () => void;
}

const toastIcons: Record<ToastType, React.ComponentType<{ className?: string }>> = {
  success: CheckCircle,
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
};

const toastColors: Record<ToastType, string> = {
  success:
    'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-900/30 text-green-800 dark:text-green-400',
  error:
    'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-900/30 text-red-800 dark:text-red-400',
  warning:
    'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-900/30 text-yellow-800 dark:text-yellow-400',
  info: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-900/30 text-blue-800 dark:text-blue-400',
};

const toastIconColors: Record<ToastType, string> = {
  success: 'text-green-500',
  error: 'text-red-500',
  warning: 'text-yellow-500',
  info: 'text-blue-500',
};

export const useToastStore = create<ToastState>()(
  persist(
    (set, get) => ({
      toasts: [],
      addToast: (toast) => {
        const id = Math.random().toString(36).substring(2, 9);
        const newToast = { ...toast, id };
        set((state) => ({ toasts: [...state.toasts, newToast] }));

        if (toast.duration !== 0) {
          setTimeout(() => {
            get().removeToast(id);
          }, toast.duration ?? 5000);
        }
        return id;
      },
      removeToast: (id) => {
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
      },
      clearToasts: () => {
        set({ toasts: [] });
      },
    }),
    {
      name: 'health-app-toasts',
      storage: createJSONStorage(() => localStorage),
      partialize: () => ({ toasts: [] }),
    }
  )
);

export const ToastProvider = ({ children }: { children: React.ReactNode }) => {
  const { toasts, removeToast } = useToastStore();

  return (
    <>
      {children}
      <div
        className="pointer-events-none fixed right-4 bottom-4 z-50 flex flex-col gap-2"
        aria-live="polite"
        aria-label="Notifications"
      >
        {toasts.map((toast) => {
          const Icon = toastIcons[toast.type];
          return (
            <div
              key={toast.id}
              className={cn(
                'animate-slide-in pointer-events-auto flex max-w-md min-w-[300px] items-start gap-3 rounded-xl border p-4 shadow-lg',
                toastColors[toast.type]
              )}
              role="alert"
            >
              <Icon
                className={cn('mt-0.5 h-5 w-5 flex-shrink-0', toastIconColors[toast.type])}
                aria-hidden="true"
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium">{toast.title}</p>
                {toast.message && <p className="mt-1 text-sm opacity-90">{toast.message}</p>}
                {toast.action && (
                  <button
                    onClick={() => {
                      toast.action?.onClick();
                      removeToast(toast.id);
                    }}
                    className="mt-2 text-sm font-medium underline hover:no-underline"
                  >
                    {toast.action.label}
                  </button>
                )}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="flex-shrink-0 rounded p-1 transition-colors hover:bg-black/10 dark:hover:bg-white/10"
                aria-label="Dismiss"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
};

export const useToast = () => {
  const { addToast, removeToast, clearToasts } = useToastStore();

  return {
    success: (
      title: string,
      message?: string,
      options?: { duration?: number; action?: Toast['action'] }
    ) => addToast({ type: 'success', title, message, ...options }),
    error: (
      title: string,
      message?: string,
      options?: { duration?: number; action?: Toast['action'] }
    ) => addToast({ type: 'error', title, message, ...options }),
    warning: (
      title: string,
      message?: string,
      options?: { duration?: number; action?: Toast['action'] }
    ) => addToast({ type: 'warning', title, message, ...options }),
    info: (
      title: string,
      message?: string,
      options?: { duration?: number; action?: Toast['action'] }
    ) => addToast({ type: 'info', title, message, ...options }),
    removeToast,
    clearToasts,
  };
};
