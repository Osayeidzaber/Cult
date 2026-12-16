"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "./cart";
import { taka, type Product } from "@/lib/products";
import { AnimatePresence, motion } from "motion/react";

export function AddForm({ p }: { p: Product }) {
  const { add } = useCart();
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [added, setAdded] = useState(false);
  const out = p.status === "out";

  return (
    <div>
      {p.sizes.length > 1 && (<><p className="text-small text-ash">Size</p>
      <div className="mt-2 flex flex-wrap gap-2">
        {p.sizes.map((s) => (
          <button key={s} type="button" disabled={out} aria-pressed={size === s} onClick={() => { setSize(s); setAdded(false); }}
            className={`press min-w-14 rounded-full px-4 py-2.5 text-small font-medium disabled:opacity-40 ${size === s ? "bg-ink text-void" : "bg-panel ring-1 ring-white/10 hover:bg-raise"}`}>
            {s}
          </button>
        ))}
      </div></>)}

      {/* phones: the button stays at the bottom of the screen */}
      {/* phones: a glass bar pinned to the bottom with the price always in view */}
      <div className="glass glass-menu fixed inset-x-3 bottom-3 z-30 shadow-[0_-10px_40px_rgb(0_0_0/0.6)] flex items-center gap-3 rounded-full p-1.5 pl-5 sm:static sm:mt-8 sm:border-0 sm:!bg-none sm:p-0 sm:!shadow-none sm:backdrop-blur-none">
        <span className="shrink-0 font-semibold tabular-nums sm:hidden">{taka(p.price)}</span>
        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            {added ? (
              <motion.div key="in" initial={{ y: 24, opacity: 0 }} animate={{ y: 0, opacity: 1, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }} exit={{ y: 24, opacity: 0, transition: { duration: 0.15 } }}
                className="flex items-center justify-end gap-3 sm:justify-between">
                <span className="hidden text-small sm:inline"><span aria-hidden>✓ </span>In your bag</span>
                <Link href="/cart" className="press whitespace-nowrap rounded-full bg-ink px-6 py-3.5 font-semibold text-void hover:bg-white">Checkout</Link>
              </motion.div>
            ) : (
              <motion.button key="add" type="button" disabled={out} exit={{ y: -24, opacity: 0, transition: { duration: 0.15 } }}
                onClick={() => { if (!size) return; add({ slug: p.slug, size, qty: 1 }); setAdded(true); }}
                className={`press w-full whitespace-nowrap rounded-full py-3.5 font-semibold transition-colors duration-200 sm:py-4 ${out ? "bg-white/10 text-ash" : size ? "bg-ink text-void hover:bg-white" : "bg-ink/85 text-void"}`}>
                {out ? "Sold out" : size ? "Add to bag" : "Pick a size above"}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
