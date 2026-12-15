import { create } from 'zustand';
import { ReactNode } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from './Button';

export interface ModalState {
  isOpen: boolean;
  title?: string;
  description?: string;
  content: ReactNode;
  size: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  onClose: () => void;
  open: (options: { title?: string; description?: string; content: ReactNode; size?: 'sm' | 'md' | 'lg' | 'xl' | 'full' }) => void;
  close: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  isOpen: false,
  title: undefined,
  description: undefined,
  content: null,
  size: 'md',
  onClose: () => {},
  open: (options) => set({ 
    isOpen: true, 
    title: options.title, 
    description: options.description, 
    content: options.content, 
    size: options.size ?? 'md' 
  }),
  close: () => set({ isOpen: false, content: null }),
}));

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-md',
  lg: 'max-w-lg',
  xl: 'max-w-xl',
  full: 'max-w-4xl',
};

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
  const { isOpen, title, description, content, size, close } = useModalStore();

  if (!isOpen) return <>{children}</>;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };

  return (
    <>
      {children}
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={close}
        aria-hidden="true"
      />
      <div
        className={cn(
          'fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-h-[90vh] overflow-hidden rounded-xl bg-white dark:bg-dark-surface shadow-xl animate-scale-in',
          sizes[size]
        )}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        aria-describedby={description ? 'modal-description' : undefined}
        onKeyDown={handleKeyDown}
      >
        {(title || description) && (
          <div className="flex items-start justify-between p-6 border-b border-surface-200 dark:border-dark-border">
            <div>
              {title && (
                <h2 id="modal-title" className="text-lg font-semibold text-surface-900 dark:text-dark-text">
                  {title}
                </h2>
              )}
              {description && (
                <p id="modal-description" className="mt-1 text-sm text-surface-500 dark:text-dark-text-muted">
                  {description}
                </p>
              )}
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={close}
              aria-label="Close dialog"
              className="text-surface-400 hover:text-surface-600 dark:text-dark-text-muted dark:hover:text-dark-text"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </Button>
          </div>
        )}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">{content}</div>
      </div>
    </>
  );
};

export const useModal = () => {
  const { open, close } = useModalStore();
  return { open, close };
};

export const AlertDialog = ({ 
  isOpen, 
  onClose, 
  title, 
  description, 
  confirmText = 'Confirm', 
  cancelText = 'Cancel', 
  variant = 'default', 
  onConfirm, 
  isLoading 
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'destructive';
  onConfirm: () => void;
  isLoading?: boolean;
}) => {
  if (!isOpen) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md rounded-xl bg-white dark:bg-dark-surface shadow-xl animate-scale-in"
        onClick={(e) => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        onKeyDown={handleKeyDown}
      >
        <div className="p-6">
          <h2 id="alert-dialog-title" className="text-lg font-semibold text-surface-900 dark:text-dark-text">
            {title}
          </h2>
          {description && (
            <p id="alert-dialog-description" className="mt-2 text-sm text-surface-500 dark:text-dark-text-muted">
              {description}
            </p>
          )}
        </div>
        <div className="border-t border-surface-200 dark:border-dark-border p-4 flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose} disabled={isLoading}>
            {cancelText}
          </Button>
          <Button
            variant={variant === 'destructive' ? 'danger' : 'primary'}
            onClick={() => {
              onConfirm();
              onClose();
            }}
            isLoading={isLoading}
          >
            {confirmText}
          </Button>
        </div>
      </div>
    </>
  );
};