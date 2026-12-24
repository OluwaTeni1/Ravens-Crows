import { useEffect, useRef } from "react";

export default function Modal({ open, onClose, title, children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (open && !ref.current.open) ref.current.showModal();
    if (!open && ref.current.open) ref.current.close();
  }, [open]);

  return (
    <dialog ref={ref} className="modal" onClose={onClose}>
      <h2>{title}</h2>
      {children}
    </dialog>
  );
}
