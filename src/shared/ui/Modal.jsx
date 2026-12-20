import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import Button from './Button.jsx';

export default function Modal({ title, children, onClose, closeLabel = 'Close' }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const previousFocus = document.activeElement;
    closeRef.current?.focus();
    function handleKey(event) {
      if (event.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleKey);
    document.body.classList.add('ui-modal-open');

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.classList.remove('ui-modal-open');
      previousFocus?.focus();
    };
  }, [onClose]);

  return createPortal(
    <div className="ui-backdrop" onClick={onClose}>
      <section className="ui-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"
        onClick={(event) => event.stopPropagation()}>
        <header className="ui-modal-header">
          <h2 id="modal-title">{title}</h2>
          <button ref={closeRef} type="button" className="ui-close" aria-label={closeLabel} onClick={onClose}>
            <X size={21} aria-hidden="true" />
          </button>
        </header>
        {children}
        <Button variant="secondary" onClick={onClose}>{closeLabel}</Button>
      </section>
    </div>,
    document.body
  );
}
