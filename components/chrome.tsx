"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "./cart";
import { Dropdown, itemClass } from "./dropdown";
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
  useEffect(() => setMenu(false), [path]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3">
      <div className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full py-1.5 pl-5 pr-1.5">
        <Link href="/" aria-label="THE CULT home" className="rounded-full py-1.5"><Wordmark /></Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Dropdown label="Shop" className="rounded-full px-4 py-2 text-small text-ink/80 hover:bg-white/10 hover:text-ink">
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
          <Link href="/#order" className="rounded-full px-4 py-2 text-small text-ink/80 transition-colors hover:bg-white/10 hover:text-ink">How to order</Link>
          <a href={IG} className="rounded-full px-4 py-2 text-small text-ink/80 transition-colors hover:bg-white/10 hover:text-ink">Instagram</a>
        </nav>

        <div className="flex items-center gap-1.5">
          <Link key={bump} href="/cart" aria-label={`Bag, ${n} items`}
            className={`press flex items-center gap-2 whitespace-nowrap rounded-full bg-ink py-2 pl-4 pr-2 text-small font-semibold text-void hover:bg-white ${bump ? "animate-[pop_300ms_var(--ease-out)]" : ""}`}>
            Bag <span className="grid min-w-6 place-items-center rounded-full bg-void/10 px-1.5 py-0.5 tabular-nums">{n}</span>
          </Link>
          <button type="button" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-label="Menu"
            className="press grid size-10 place-items-center rounded-full hover:bg-white/10 md:hidden">
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden>
              <path d={menu ? "M5 5l10 10M15 5 5 15" : "M3 7h14M3 13h14"} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* phones: the menu drops down from the bar as one glass sheet */}
      {menu && (
        <nav className="glass glass-menu pop mx-auto mt-2 max-w-6xl rounded-3xl p-2 md:hidden">
          <Link href="/shop" className={`${itemClass} text-body`}>Shop all <span className="text-ash">{products.length}</span></Link>
          <Link href="/shop?c=New" className={`${itemClass} text-body`}>New in</Link>
          {categories.map((c) => <Link key={c} href={`/shop?c=${c}`} className={`${itemClass} text-body`}>{c} <span className="text-ash">{count(c)}</span></Link>)}
          <div className="my-1 h-px bg-white/10" />
          <Link href="/#order" className={`${itemClass} text-body`}>How to order</Link>
          <a href={IG} className={`${itemClass} text-body`}>Instagram</a>
        </nav>
      )}
    </header>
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
