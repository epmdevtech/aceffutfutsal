import { useEffect, useRef, type KeyboardEvent } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { PhotoFrame } from '../../components/ui/PhotoFrame';
import type { GalleryPhoto } from '../../content/schemas/gallery';

interface LightboxModalProps {
  item: GalleryPhoto;
  trigger: HTMLAnchorElement;
  position: number;
  total: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

const control =
  'inline-flex min-h-11 min-w-11 items-center justify-center rounded-control border border-field bg-surface text-foreground hover:text-accent-hover';

export function LightboxModal({
  item,
  trigger,
  position,
  total,
  onClose,
  onPrev,
  onNext
}: LightboxModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const hasNavigation = total > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    try {
      dialog.showModal();
    } catch {
      window.location.assign(trigger.href);
      return;
    }
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
      trigger.focus({ preventScroll: true });
    };
  }, [trigger]);

  function handleKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (
      hasNavigation &&
      (event.key === 'ArrowLeft' || event.key === 'ArrowRight')
    ) {
      event.preventDefault();
      if (event.key === 'ArrowLeft') onPrev();
      else onNext();
    }
    if (event.key !== 'Tab') return;

    if (!hasNavigation) {
      event.preventDefault();
    } else if (event.shiftKey && event.target === closeRef.current) {
      event.preventDefault();
      nextRef.current?.focus();
    } else if (!event.shiftKey && event.target === nextRef.current) {
      event.preventDefault();
      closeRef.current?.focus();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-modal="true"
      aria-label={`Visualização de imagem: ${item.alt}`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={handleKeyDown}
      className="theme-dark fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-auto bg-brand-dark p-4 text-foreground sm:p-6"
    >
      <div className="mx-auto flex min-h-full max-w-6xl flex-col items-center justify-center">
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className={`mb-3 self-end ${control}`}
          aria-label="Fechar visualização ampliada"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
        <figure className="flex w-full flex-col items-center">
          <PhotoFrame className="max-w-full">
            <img
              src={item.src}
              alt={item.alt}
              width={item.width}
              height={item.height}
              className="h-auto max-h-[68svh] w-auto max-w-full object-contain"
            />
          </PhotoFrame>
          {item.caption && (
            <figcaption className="mt-3 max-w-2xl text-center text-sm text-muted">
              {item.caption}
            </figcaption>
          )}
        </figure>
        <div
          role="status"
          className={hasNavigation ? 'mt-3 text-sm text-muted' : 'sr-only'}
        >
          <span className="sr-only">{item.alt}. </span>
          {position} de {total}
        </div>
        {hasNavigation && (
          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={onPrev}
              className={control}
              aria-label="Imagem anterior"
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <button
              ref={nextRef}
              type="button"
              onClick={onNext}
              className={control}
              aria-label="Próxima imagem"
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
