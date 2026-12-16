"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart";
import { categories } from "@/lib/products";

export const IG = "https://www.instagram.com/enterthe_cult/";
const ease = [0.22, 1, 0.36, 1] as const;

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`serif text-[1.5rem] leading-none ${className}`}>The <em className="italic">Cult</em></span>;
}

const links: [string, string][] = [["/shop", "Shop"], ...categories.map((c) => [`/shop?c=${c}`, c] as [string, string]), ["/#order", "How to order"]];

function BagIcon({ n }: { n: number }) {
  return (
    <span className="relative grid size-9 place-items-center">
      <svg viewBox="0 0 24 24" className="size-[19px]" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
        <path d="M5 8h14l-1 12H6L5 8Z" strokeLinejoin="round" /><path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>
      <AnimatePresence>
        {n > 0 && (
          <motion.span key={n} initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1, transition: { type: "spring", stiffness: 500, damping: 22 } }} exit={{ scale: 0.4, opacity: 0, transition: { duration: 0.12 } }}
            className="absolute -right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[0.625rem] font-bold tabular-nums text-void">{n}</motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}

/** Thin, quiet nav. Translucent once you scroll; a full-screen sheet on phones. */
export function Header() {
  const { lines } = useCart();
  const path = usePathname();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const last = useRef(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const on = () => {
      const y = scrollY;
      setSolid(y > 8);
      setHidden((h) => (y > 240 && y > last.current + 6 ? true : y < last.current - 6 ? false : h));
      last.current = y;
    };
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    if (!menu) return;
    document.documentElement.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", esc);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", esc); };
  }, [menu]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${hidden && !menu ? "-translate-y-full" : ""}`}>
      <div className={`transition-[background-color,backdrop-filter,border-color] duration-300 ${solid || menu ? "border-b border-white/[0.08] bg-black/80 backdrop-blur-xl" : "border-b border-transparent"}`}>
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5" aria-label="Main">
          <Link href="/" aria-label="THE CULT home" className="text-[1.05rem]"><Wordmark /></Link>
          <ul className="hidden items-center gap-8 text-[0.6875rem] uppercase tracking-[0.22em] text-ink/70 md:flex">
            {links.map(([h, l]) => (
              <li key={h}><Link href={h} className="transition-colors duration-200 hover:text-ink">{l}</Link></li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <Link href="/cart" aria-label={`Bag, ${n} items`} className="press rounded-full text-ink/85 hover:text-ink"><BagIcon n={n} /></Link>
            <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Menu" className="press grid size-9 place-items-center md:hidden">
              <span aria-hidden className="relative block h-3 w-[18px]">
                <span className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ease-out ${menu ? "top-1.5 rotate-45" : "top-0.5"}`} />
                <span className={`absolute left-0 h-px w-full bg-current transition-all duration-300 ease-out ${menu ? "top-1.5 -rotate-45" : "top-[9px]"}`} />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {/* phones: the sheet slides down and the links follow, one after another */}
      <AnimatePresence>
        {menu && (
          <motion.div className="fixed inset-x-0 bottom-0 top-16 bg-[rgb(0_0_0/0.96)] backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.25 } }} exit={{ opacity: 0, transition: { duration: 0.15 } }}>
            <ul className="px-8 pt-6">
              {links.map(([h, l], i) => (
                <motion.li key={h} initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease, delay: 0.04 + i * 0.035 } }} exit={{ opacity: 0, transition: { duration: 0.1 } }}>
                  <Link href={h} className="serif block py-2 text-[2.5rem] leading-tight text-ink/90 hover:text-ink">{l}</Link>
                </motion.li>
              ))}
              <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.3 } }} className="mt-6 border-t border-white/10 pt-6">
                <a href={IG} className="text-ash hover:text-ink">Instagram ↗</a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-48 border-t border-ink/10 text-[0.8125rem] leading-relaxed text-ash">
      <div className="mx-auto max-w-6xl px-5 pb-8 pt-12">
        <p className="border-b border-white/10 pb-6">Every piece is thrifted and one of one. Photos are of the actual item. Orders are confirmed by DM on Instagram; delivery across Bangladesh, cash on delivery.</p>
        <div className="grid grid-cols-2 gap-8 py-8 sm:grid-cols-4">
          <div>
            <h3 className="label mb-4">Shop</h3>
            <ul className="space-y-1.5">
              <li><Link className="hover:text-ink hover:underline" href="/shop">Shop all</Link></li>
              {categories.map((c) => <li key={c}><Link className="hover:text-ink hover:underline" href={`/shop?c=${c}`}>{c}</Link></li>)}
            </ul>
          </div>
          <div>
            <h3 className="label mb-4">Orders</h3>
            <ul className="space-y-1.5">
              <li><Link className="hover:text-ink hover:underline" href="/#order">How to order</Link></li>
              <li><Link className="hover:text-ink hover:underline" href="/cart">Your bag</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="label mb-4">The Cult</h3>
            <ul className="space-y-1.5">
              <li><a className="hover:text-ink hover:underline" href={IG}>Instagram</a></li>
              <li><a className="hover:text-ink hover:underline" href="https://ig.me/m/enterthe_cult">Send a DM</a></li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-white/10 pt-6 sm:flex-row">
          <span>© 2026 THE CULT. For the few.</span>
          <span>Dhaka, Bangladesh</span>
        </div>
      </div>
    </footer>
  );
}
