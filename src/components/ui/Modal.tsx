import { useEffect, useRef } from 'react';
import { useModal } from '@/context/ModalContext';
import { MODAL_CONTENT } from '@/data/homeData';

export function Modal() {
  const { activeModal, closeModal } = useModal();
  const boxRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.classList.toggle('modal-open', activeModal !== null);
    if (activeModal) {
      closeBtnRef.current?.focus();
    }
    return () => document.body.classList.remove('modal-open');
  }, [activeModal]);

  useEffect(() => {
    if (!activeModal) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
        return;
      }

      if (event.key === 'Tab' && boxRef.current) {
        const focusable = Array.from(
          boxRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, closeModal]);

  if (!activeModal) return null;

  const entry = MODAL_CONTENT[activeModal];

  return (
    <div
      className="modal"
      id="modal"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeModal();
      }}
    >
      <div
        ref={boxRef}
        className="modal__box"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modalTitle"
      >
        <button
          ref={closeBtnRef}
          type="button"
          className="modal__close"
          aria-label="Close dialog"
          onClick={closeModal}
        >
          &times;
        </button>

        <h3 className="modal__title" id="modalTitle">
          {entry.title}
        </h3>

        <div className="modal__body">
          {entry.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}

          {entry.bullets && (
            <ul>
              {entry.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
