"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useCart } from "./cart";
import { categories } from "@/lib/products";
import { Mesh } from "./mesh";

export const IG = "https://www.instagram.com/enterthe_cult/";
const ease = [0.22, 1, 0.36, 1] as const;

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`font-semibold tracking-[-0.02em] ${className}`}>enterthe_<b className="font-extrabold">CULT</b></span>;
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

/** LORVI's floating pill, dark: wide and clear over the hero, tightens into a solid pill on scroll. */
export function Header() {
  const { lines } = useCart();
  const path = usePathname();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const prev = useRef(n);
  const [pulse, setPulse] = useState(0);
  const [tight, setTight] = useState(false);
  const [menu, setMenu] = useState(false);
  useEffect(() => { if (n > prev.current) setPulse((k) => k + 1); prev.current = n; }, [n]);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const on = () => setTight(scrollY > 24 || location.pathname !== "/");
    on(); addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, [path]);
  const nav: [string, string][] = [["/shop", "Shop all"], ["/shop?c=New", "New in"], ["/#order", "How to order"]];
  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 md:border-0 md:px-3 md:pt-3 ${tight || menu ? "border-white/10 bg-[rgb(9_9_11/0.92)] backdrop-blur-xl md:bg-transparent md:backdrop-blur-none" : "border-transparent"}`}>
      <div className={`mx-auto flex h-14 w-full items-center justify-between px-4 md:h-auto md:rounded-full md:transition-[max-width,padding,background-color,box-shadow] md:duration-500 md:ease-[cubic-bezier(0.16,1,0.3,1)] ${tight ? "md:max-w-3xl md:py-1.5 md:pl-4 md:pr-1.5 md:glass md:glass-menu" : "md:max-w-6xl md:py-3 md:pl-4 md:pr-2"}`}>
        <Link href="/" aria-label="THE CULT home" className="text-[1.05rem]"><Wordmark /></Link>
        <nav className="hidden items-center gap-1 text-small font-medium md:flex">
          {nav.map(([h, l]) => <Link key={h} href={h} className="rounded-full px-3.5 py-2 text-ink/70 transition-colors hover:bg-white/10 hover:text-ink">{l}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <Link key={pulse} href="/cart" aria-label={`Bag, ${n} items`}
            className={`press ${pulse ? "bag-pulse " : ""}flex items-center gap-2 whitespace-nowrap rounded-full bg-ink py-2 pl-3.5 pr-2 text-small font-semibold text-void hover:bg-white`}>
            Bag<span className="grid min-w-6 place-items-center rounded-full bg-void px-1.5 py-0.5 tabular-nums text-ink">{n}</span>
          </Link>
          <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Menu" className="press grid size-9 place-items-center rounded-full bg-white/10 md:hidden">
            <span aria-hidden className="relative block h-3 w-4">
              <span className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${menu ? "top-[5px] rotate-45" : "top-0.5"}`} />
              <span className={`absolute left-0 h-0.5 w-full rounded bg-current transition-all duration-300 ${menu ? "top-[5px] -rotate-45" : "top-[9px]"}`} />
            </span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {menu && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.22, ease } }} exit={{ opacity: 0, y: -8, transition: { duration: 0.14 } }}
            className="glass glass-menu mx-3 mt-2 rounded-3xl p-2 md:hidden">
            {[...nav, ...categories.map((c) => [`/shop?c=${c}`, c] as [string, string])].map(([h, l]) => (
              <Link key={h} href={h} className="block rounded-xl px-2 py-3 text-lead font-semibold text-ink/90 hover:bg-white/5">{l}</Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="wash mx-3 mb-3 mt-28 rounded-[2rem]">
      <Mesh />
      <div className="mx-auto grid max-w-6xl gap-8 px-5 pb-10 pt-14 sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr] md:gap-10 md:pt-16">
        <div>
          <p className="max-w-[12ch] text-title font-bold">For the few.</p>
          <a href={IG} className="press mt-6 inline-block whitespace-nowrap rounded-full bg-ink px-6 py-3 text-small font-semibold text-void hover:bg-white">Follow @enterthe_cult</a>
        </div>
        <div className="text-small">
          <h3 className="font-semibold">Shop</h3>
          <ul className="mt-3 space-y-2 text-ink/70">
            <li><Link className="hover:text-ink" href="/shop">Shop all</Link></li>
            {categories.map((c) => <li key={c}><Link className="hover:text-ink" href={`/shop?c=${c}`}>{c}</Link></li>)}
          </ul>
        </div>
        <div className="text-small">
          <h3 className="font-semibold">Orders</h3>
          <p className="mt-3 text-ink/70">Thrifted, one of one, no restocks. Confirmed by DM on Instagram. Cash on delivery across Bangladesh.</p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-3 border-t border-white/10 px-5 py-6 text-small text-ash sm:flex-row sm:items-center sm:justify-between">
        <Wordmark />
        <span>© 2026 THE CULT · Dhaka</span>
      </div>
    </footer>
  );
}
