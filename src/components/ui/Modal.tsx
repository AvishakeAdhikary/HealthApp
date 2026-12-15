import { create } from 'zustand';
import type { ReactNode } from 'react';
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
  open: (options: {
    title?: string;
    description?: string;
    content: ReactNode;
    size?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  }) => void;
  close: () => void;
}

export const useModalStore = create<ModalState>((set) => ({
  isOpen: false,
  title: undefined,
  description: undefined,
  content: null,
  size: 'md',
  onClose: () => {},
  open: (options) =>
    set({
      isOpen: true,
      title: options.title,
      description: options.description,
      content: options.content,
      size: options.size ?? 'md',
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
        className="animate-fade-in fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={close}
        aria-hidden="true"
      />
      <div
        className={cn(
          'dark:bg-dark-surface animate-scale-in fixed top-1/2 left-1/2 z-50 max-h-[90vh] w-full -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl bg-white shadow-xl',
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
          <div className="border-surface-200 dark:border-dark-border flex items-start justify-between border-b p-6">
            <div>
              {title && (
                <h2
                  id="modal-title"
                  className="text-surface-900 dark:text-dark-text text-lg font-semibold"
                >
                  {title}
                </h2>
              )}
              {description && (
                <p
                  id="modal-description"
                  className="text-surface-500 dark:text-dark-text-muted mt-1 text-sm"
                >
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
        <div className="max-h-[calc(90vh-120px)] overflow-y-auto p-6">{content}</div>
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
  isLoading,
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
        className="animate-fade-in fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div
        className="dark:bg-dark-surface animate-scale-in fixed top-1/2 left-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        onKeyDown={handleKeyDown}
      >
        <div className="p-6">
          <h2
            id="alert-dialog-title"
            className="text-surface-900 dark:text-dark-text text-lg font-semibold"
          >
            {title}
          </h2>
          {description && (
            <p
              id="alert-dialog-description"
              className="text-surface-500 dark:text-dark-text-muted mt-2 text-sm"
            >
              {description}
            </p>
          )}
        </div>
        <div className="border-surface-200 dark:border-dark-border flex justify-end gap-3 border-t p-4">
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
