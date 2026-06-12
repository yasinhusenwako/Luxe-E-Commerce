import React, { useEffect } from 'react';

const Modal = ({
  isOpen = false,
  onClose,
  title,
  children,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  size = 'md'
}) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const sizeClasses = size === 'sm' ? 'max-w-sm' : size === 'lg' ? 'max-w-2xl' : 'max-w-md';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-on-background/40 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      ></div>

      {/* Modal Card */}
      <div className={`bg-surface-container-lowest border border-outline-variant rounded-xl shadow-xl w-full ${sizeClasses} relative z-10 overflow-hidden transform transition-all duration-300`}>
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-outline-variant/30">
          <h3 className="text-headline-sm font-bold text-on-surface">{title}</h3>
          <button
            onClick={onClose}
            className="text-on-surface-variant hover:text-primary hover:bg-surface-container p-1.5 rounded-full transition-all"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 font-sans text-body-md text-on-surface-variant max-h-[70vh] overflow-y-auto">
          {children}
        </div>

        {/* Footer */}
        {(onConfirm || onClose) && (
          <div className="flex justify-end gap-3 px-6 py-4 border-t border-outline-variant/30 bg-surface-container-low">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-outline text-on-surface hover:bg-surface-container-high text-[13px] font-semibold rounded-lg transition-all"
              >
                {cancelText}
              </button>
            )}
            {onConfirm && (
              <button
                type="button"
                onClick={onConfirm}
                className="px-4 py-2 bg-primary text-on-primary hover:bg-primary-container text-[13px] font-semibold rounded-lg transition-all active:scale-95 shadow-sm"
              >
                {confirmText}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;
export { Modal };
