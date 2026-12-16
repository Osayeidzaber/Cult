"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** Glass dropdown: closes on outside tap, Escape, or picking an item. */
export function Dropdown({ label, children, align = "left", className = "" }: {
  label: ReactNode;
  children: (close: () => void) => ReactNode;
  align?: "left" | "right";
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const out = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false); };
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("pointerdown", out); addEventListener("keydown", esc);
    return () => { removeEventListener("pointerdown", out); removeEventListener("keydown", esc); };
  }, [open]);
  return (
    <div ref={ref} className="relative">
      <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}
        className={`press flex items-center gap-1.5 whitespace-nowrap ${className}`}>
        {label}
        <svg viewBox="0 0 12 12" className={`size-3 transition-transform duration-200 ${open ? "rotate-180" : ""}`} aria-hidden>
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <div role="menu" className={`glass glass-menu pop absolute top-full z-50 mt-2 min-w-52 rounded-2xl p-1.5 ${align === "right" ? "right-0" : "left-0"}`}>
          {children(() => setOpen(false))}
        </div>
      )}
    </div>
  );
}

export const itemClass = "flex w-full items-center justify-between gap-6 rounded-xl px-3 py-2.5 text-left text-small text-ink/80 transition-colors hover:bg-white/10 hover:text-ink";
