import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { cn } from '../../utils/helpers';

/**
 * Accessible native <dialog> modal wrapper with top-layer focus management.
 */
export default function Modal({ isOpen, onClose, title, children, className = '' }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose?.();
        }
      }}
      aria-labelledby="ckbs-modal-title"
      className={cn(
        'm-auto w-[min(92vw,34rem)] rounded-3xl border border-[#061535]/10 bg-white p-6 sm:p-8 text-[#061535] shadow-2xl backdrop:bg-[#061535]/65 backdrop:backdrop-blur-sm',
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <h2 id="ckbs-modal-title" className="text-xl font-bold text-[#061535]">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#061535]/15 text-[#061535] hover:bg-[#F4F8FC] cursor-pointer"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
      <div className="mt-4">{children}</div>
    </dialog>
  );
}
