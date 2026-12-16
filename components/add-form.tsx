"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./cart";
import type { Product } from "@/lib/products";

export function AddForm({ p }: { p: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [added, setAdded] = useState(false);
  const out = p.status === "out";

  return (
    <div>
      <p className="text-small text-ash">Size</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {p.sizes.map((s) => (
          <button key={s} type="button" disabled={out} aria-pressed={size === s} onClick={() => { setSize(s); setAdded(false); }}
            className={`press min-w-14 rounded-full px-4 py-2.5 text-small font-medium disabled:opacity-40 ${size === s ? "bg-ink text-void" : "glass hover:bg-white/10"}`}>
            {s}
          </button>
        ))}
      </div>

      {/* phones: the button stays at the bottom of the screen */}
      <div className="fixed inset-x-3 bottom-3 z-30 sm:static sm:mt-8">
        {added ? (
          <div className="glass glass-menu pop flex items-center justify-between gap-3 rounded-full p-1.5 pl-5">
            <span className="text-small"><span aria-hidden>✓ </span>In your bag · {size}</span>
            <Link href="/cart" className="press whitespace-nowrap rounded-full bg-ink px-5 py-2.5 text-small font-semibold text-void hover:bg-white">Checkout →</Link>
          </div>
        ) : (
          <button type="button" disabled={out || !size} onClick={() => { add({ slug: p.slug, size: size!, qty: 1 }); setAdded(true); }}
            className="press w-full whitespace-nowrap rounded-full bg-ink py-4 font-semibold text-void shadow-[0_12px_40px_-12px_rgb(0_0_0/0.9)] hover:bg-white disabled:bg-[#2a2a2f] disabled:text-ash">
            {out ? "Sold out" : size ? "Add to bag" : "Choose a size"}
          </button>
        )}
      </div>
    </div>
  );
}
