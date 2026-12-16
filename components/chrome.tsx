"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./cart";
import { Dropdown, itemClass, menuIn, menuOut } from "./dropdown";
import { AnimatePresence, motion } from "motion/react";
import { categories, products } from "@/lib/products";

export const IG = "https://www.instagram.com/enterthe_cult/";

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`text-body font-semibold tracking-[-0.03em] ${className}`}>enterthe_<span className="font-bold">Cult</span></span>;
}

const count = (c: string) => products.filter((p) => p.category === c).length;

export function Header() {
  const { lines } = useCart();
  const path = usePathname();
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const prev = useRef(n);
  const [bump, setBump] = useState(0);
  const [menu, setMenu] = useState(false);
  useEffect(() => { if (n > prev.current) setBump((k) => k + 1); prev.current = n; }, [n]);
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => setMenu(false), [path]);
  // hide while scrolling down, come back on any scroll up
  useEffect(() => {
    let last = scrollY;
    const on = () => { const y = scrollY; setHidden((h) => (y > 200 && y > last + 4 ? true : y < last - 4 ? false : h)); setSolid(y > 24); last = y; };
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  // phone menu: lock the page behind it, close on Escape
  useEffect(() => {
    if (!menu) return;
    document.documentElement.style.overflow = "hidden";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    addEventListener("keydown", esc);
    return () => { document.documentElement.style.overflow = ""; removeEventListener("keydown", esc); };
  }, [menu]);

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${hidden && !menu ? "-translate-y-full" : ""}`}>
      <AnimatePresence>
        {menu && <motion.button key="scrim" aria-label="Close menu" onClick={() => setMenu(false)} className="fixed inset-0 -z-10 bg-void/70 md:hidden"
          initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { duration: 0.2 } }} exit={{ opacity: 0, transition: { duration: 0.12 } }} />}
      </AnimatePresence>

      {/* three zones: menu left, mark centred, actions right */}
      <div className={`border-b transition-[background-color,border-color,backdrop-filter] duration-300 ${solid || menu ? "border-white/10 bg-void/75 backdrop-blur-xl" : "border-transparent"}`}>
      <div className="mx-auto grid h-16 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-3 sm:px-5 md:h-[4.5rem]">
        <div className="flex items-center">
          <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Menu"
            className="press grid size-11 place-items-center rounded-full hover:bg-white/10 md:hidden">
            <span aria-hidden className="relative block h-3 w-5">
              <span className={`absolute left-0 h-[1.5px] w-5 rounded bg-current transition-all duration-200 ease-out ${menu ? "top-[5px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 h-[1.5px] w-5 rounded bg-current transition-all duration-200 ease-out ${menu ? "top-[5px] -rotate-45" : "top-[10px]"}`} />
            </span>
          </button>
          <nav className="hidden items-center md:flex">
            <Dropdown label="Shop" className="rounded-full px-4 py-2.5 text-body font-medium text-ink/80 hover:bg-white/10 hover:text-ink">
              {(close) => (
                <>
                  <Link role="menuitem" href="/shop" onClick={close} className={itemClass}>Shop all <span className="text-ash">{products.length}</span></Link>
                  <Link role="menuitem" href="/shop?c=New" onClick={close} className={itemClass}>New in <span className="text-ash">{products.filter((p) => p.isNew).length}</span></Link>
                  <div className="my-1 h-px bg-white/10" />
                  {categories.map((c) => (
                    <Link role="menuitem" key={c} href={`/shop?c=${c}`} onClick={close} className={itemClass}>{c} <span className="text-ash">{count(c)}</span></Link>
                  ))}
                </>
              )}
            </Dropdown>
            <Link href="/#order" className="rounded-full px-4 py-2.5 text-body font-medium text-ink/80 transition-colors duration-200 hover:bg-white/10 hover:text-ink">How to order</Link>
          </nav>
        </div>

        <Link href="/" aria-label="THE CULT home" className="rounded-full px-3 py-1 text-[1.2rem] leading-none md:text-[1.4rem]">
          <Wordmark className="!text-[inherit]" />
        </Link>

        <div className="flex items-center justify-end gap-1">
          <a href={IG} aria-label="Instagram" className="press hidden size-11 place-items-center rounded-full text-ink/80 hover:bg-white/10 hover:text-ink sm:grid">
            <svg viewBox="0 0 24 24" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
          </a>
          <Link key={bump} href="/cart" aria-label={`Bag, ${n} items`}
            className={`press group flex h-11 items-center gap-2 whitespace-nowrap rounded-full bg-ink pl-4 pr-1.5 text-small font-semibold text-void transition-colors duration-200 hover:bg-white ${bump ? "animate-[pop_300ms_var(--ease-out)]" : ""}`}>
            Bag <span className="grid size-8 place-items-center rounded-full bg-void text-ink tabular-nums">{n}</span>
          </Link>
        </div>
      </div>
      </div>

      {/* phones: the sheet grows out of the menu button, top-left */}
      <AnimatePresence>
        {menu && (
          <motion.nav initial={menuOut} animate={menuIn} exit={menuOut} style={{ transformOrigin: "top left" }}
            className="glass glass-menu mx-3 mt-2 rounded-3xl p-2 md:hidden">
            {([["/shop", "Shop all", products.length], ["/shop?c=New", "New in", products.filter((p) => p.isNew).length], ...categories.map((c) => [`/shop?c=${c}`, c, count(c)])] as [string, string, number][]).map(([h, l, k], i) => (
              <motion.div key={h} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1], delay: 0.03 * i } }}>
                <Link href={h} className={`${itemClass} py-3 text-title font-semibold`}>{l}<span className="text-small font-normal text-ash">{k}</span></Link>
              </motion.div>
            ))}
            <div className="my-1 h-px bg-white/10" />
            <div className="grid grid-cols-2 gap-1">
              <Link href="/#order" className={`${itemClass} text-body`}>How to order</Link>
              <a href={IG} className={`${itemClass} text-body`}>Instagram ↗</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Primary call to action: fills on hover and the arrow slips out and back in. */
export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="press group relative inline-flex h-14 items-center gap-4 overflow-hidden whitespace-nowrap rounded-full bg-ink pl-7 pr-2 font-semibold text-void">
      <span aria-hidden className="absolute inset-[1.5px] origin-left scale-x-0 rounded-full bg-void transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100" />
      <span className="relative transition-colors duration-300 group-hover:text-ink">{children}</span>
      <span aria-hidden className="relative grid size-10 place-items-center overflow-hidden rounded-full bg-void text-ink transition-[transform,background-color,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-void">
        <span className="transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-8">→</span>
        <span className="absolute -translate-x-8 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0">→</span>
      </span>
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="mt-32 border-t border-white/10 bg-void/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-2 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="text-title font-semibold">For the few.</p>
          <a href={IG} className="press glass mt-6 inline-flex whitespace-nowrap rounded-full px-5 py-2.5 text-small font-medium hover:bg-white/10">Follow @enterthe_cult</a>
        </div>
        <div className="text-small">
          <h3 className="font-semibold">Shop</h3>
          <ul className="mt-3 space-y-2 text-ash">
            <li><Link className="hover:text-ink" href="/shop">Shop all</Link></li>
            {categories.map((c) => <li key={c}><Link className="hover:text-ink" href={`/shop?c=${c}`}>{c}</Link></li>)}
          </ul>
        </div>
        <div className="text-small">
          <h3 className="font-semibold">Orders</h3>
          <p className="mt-3 text-ash">Thrifted one of one, no restocks. Orders confirmed by DM, delivery across Bangladesh.</p>
        </div>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col gap-2 border-t border-white/10 px-5 py-6 text-small text-ash sm:flex-row sm:justify-between">
        <Wordmark className="text-ink" />
        <span>© 2026 THE CULT · Bangladesh</span>
      </div>
    </footer>
  );
}
