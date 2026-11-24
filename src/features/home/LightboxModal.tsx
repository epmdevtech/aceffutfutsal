import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import type { GalleryItem } from '@/data/gallery';

interface LightboxModalProps {
  item: GalleryItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const trigger = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      if (trigger instanceof HTMLElement) trigger.focus();
    };
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      if (event.key === 'ArrowLeft') onPrev();
      else onNext();
    }

    if (event.key !== 'Tab') return;

    if (event.shiftKey && event.target === closeRef.current) {
      event.preventDefault();
      nextRef.current?.focus();
    } else if (!event.shiftKey && event.target === nextRef.current) {
      event.preventDefault();
      closeRef.current?.focus();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-label={`Visualização de imagem: ${item.title}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={handleKeyDown}
      className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none items-center justify-center bg-slate-950/95 text-slate-100 backdrop-blur-xl p-4 sm:p-6 open:flex"
    >
      {/* Close button */}
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-slate-900 border border-slate-700 text-slate-300 hover:text-white hover:bg-red-700 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
        aria-label="Fechar visualização ampliada"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Prev button */}
      <button
        type="button"
        onClick={onPrev}
        className="absolute left-4 z-40 p-3 rounded-full bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400"
        aria-label="Imagem anterior"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      {/* Next button */}
      <button
        ref={nextRef}
        type="button"
        onClick={onNext}
        className="absolute right-4 z-40 p-3 rounded-full bg-slate-900/80 border border-slate-700 text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-all focus:outline-none focus:ring-2 focus:ring-amber-400"
        aria-label="Próxima imagem"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Image container & caption */}
      <div className="max-w-5xl w-full max-h-[90vh] flex flex-col items-center">
        <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl bg-slate-950 max-h-[75vh] flex items-center justify-center">
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[72vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="mt-4 text-center max-w-2xl px-4">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold uppercase mb-1.5">
            <Tag className="w-3 h-3" />
            <span>{item.category}</span>
          </div>
          <h3
            aria-live="polite"
            aria-atomic="true"
            className="text-lg sm:text-xl font-bold text-slate-100"
          >
            {item.title}
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            {item.description}
          </p>
        </div>
      </div>
    </dialog>
  );
};
