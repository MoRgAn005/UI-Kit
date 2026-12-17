import { useEffect, useRef } from 'react';
import Button from './Button.jsx';

export default function Modal({ title, children, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose();
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <section
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="modal-header">
          <h2 id="modal-title">{title}</h2>
          <button ref={closeRef} type="button" className="close-button" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </div>
        {children}
        <Button variant="secondary" onClick={onClose}>Закрыть</Button>
      </section>
    </div>
  );
}
