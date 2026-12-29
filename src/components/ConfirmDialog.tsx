import { useEffect, useRef } from 'react';

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  keepLabel: string;
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  keepLabel,
  onConfirm,
  onClose,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-dialog-title"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      className="w-[calc(100%-32px)] max-w-[358px] rounded-lg border border-outline bg-surface-container-lowest p-gutter-md shadow-lg"
    >
      <div className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 id="confirm-dialog-title" className="font-headline text-title-md text-on-surface">
            {title}
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">{description}</p>
        </div>
        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={onConfirm}
            className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded bg-error text-on-error flex items-center justify-center font-headline text-label-lg hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {confirmLabel}
          </button>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="min-h-[48px] w-full px-gutter-md py-gutter-sm rounded border border-primary bg-surface-container-lowest text-primary flex items-center justify-center font-headline text-label-lg hover:bg-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
          >
            {keepLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
}
