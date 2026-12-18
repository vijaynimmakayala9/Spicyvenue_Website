"use client";
import { useEffect, useRef } from "react";
import { X } from "lucide-react";
export default function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
}) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = old;
    };
  }, [open]);
  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClick={(e) => {
        if (e.target === ref.current) onClose();
      }}
      className={`m-auto max-h-[90dvh] w-[calc(100%_-_2rem)] overflow-auto rounded-[24px] border border-[#E9DED2] bg-white p-0 shadow-2xl backdrop:bg-[#211C17]/70 ${wide ? "max-w-4xl" : "max-w-xl"}`}
      aria-label={title}
    >
      <div className="relative p-4 sm:p-7">
        <button
          aria-label="Close dialog"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center rounded-full border border-[#E9DED2] bg-white text-[#C92127] shadow-md"
        >
          <X size={21} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
