import { useEffect, useRef } from 'react';

// A reusable pop-up built on the native <dialog> element. The browser gives
// us focus trapping, the Escape key and a backdrop for free, which is better
// for accessibility than a hand-made <div> overlay.
export default function Modal({ title, onClose, size = 'large', children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog ref={dialogRef} className={`modal modal--${size}`} aria-label={title} onClose={onClose}>
      <button type="button" className="modal__close" onClick={onClose} aria-label="Close">
        ×
      </button>
      {children}
    </dialog>
  );
}
