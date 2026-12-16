"use client";
import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "./product-card";
import { Dropdown, itemClass } from "./dropdown";

const tabs: string[] = ["All", "New", ...categories];
const label = (t: string) => (t === "All" ? "Shop all" : t === "New" ? "New in" : t);
const blurb: Record<string, string> = {
  All: "Everything on the rack right now. One of each, so don’t sleep on it.",
  New: "Fresh off the last dig. Posted this week.",
  Jackets: "Work jackets, leather and denim. The heavy stuff.",
  Tops: "Graphic crews and sweats with a story.",
  Bottoms: "Wide, washed and stacked at the ankle.",
  Extras: "Chains and the small things that finish a fit.",
};
const sorts = { featured: "Featured", low: "Price: low to high", high: "Price: high to low" } as const;
type Sort = keyof typeof sorts;
const ease = [0.16, 1, 0.3, 1] as const;

export function Shop({ initial = "All" }: { initial?: string }) {
  const [tab, setTab] = useState(tabs.includes(initial) ? initial : "All");
  const [sort, setSort] = useState<Sort>("featured");
  const [inStock, setInStock] = useState(false);
  const list = useMemo(() => {
    let l = products.filter((p) => tab === "All" || (tab === "New" ? p.isNew : p.category === tab));
    if (inStock) l = l.filter((p) => p.status !== "out");
    return sort === "featured" ? l : [...l].sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  }, [tab, sort, inStock]);
  const covers = list.slice(0, 3);

  return (
    <>
      {/* heading swaps with the category: old one leaves faster than the new one arrives */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="min-w-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.26, ease } }} exit={{ opacity: 0, y: -10, transition: { duration: 0.14 } }}>
              <h1 className="text-display font-bold">{label(tab)}</h1>
              <p className="mt-4 max-w-[40ch] text-ink/70">{blurb[tab]}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        {/* a small fanned peek of what's in this rack */}
        <div className="relative hidden h-32 w-56 md:block" aria-hidden>
          {covers.map((p, i) => (
            <motion.span key={`${tab}-${p.slug}`} className="absolute bottom-0 block h-28 w-22 overflow-hidden rounded-xl ring-1 ring-white/15"
              style={{ left: i * 56 }} initial={{ opacity: 0, y: 20, rotate: 0 }} animate={{ opacity: 1, y: 0, rotate: (i - 1) * 7, transition: { duration: 0.3, ease, delay: i * 0.05 } }}>
              <Image src={p.image} alt="" fill sizes="88px" className="object-cover" style={p.pos ? { objectPosition: p.pos } : undefined} />
            </motion.span>
          ))}
        </div>
      </div>

      {/* sticky toolbar so filters stay in reach while you scroll the rack */}
      <div className="sticky top-16 z-20 -mx-5 mt-10 bg-void/80 px-5 py-3 backdrop-blur-xl md:top-[4.5rem]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div role="tablist" className="glass flex max-w-full gap-1 overflow-x-auto rounded-full p-1 [scrollbar-width:none]">
            {tabs.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                className={`press relative whitespace-nowrap rounded-full px-4 py-2 text-small font-medium transition-colors duration-200 ${tab === t ? "text-void" : "text-ink/70 hover:text-ink"}`}>
                {tab === t && <motion.span layoutId="shop-tab" className="absolute inset-0 rounded-full bg-ink" transition={{ duration: 0.28, ease }} />}
                <span className="relative">{label(t)}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button type="button" role="switch" aria-checked={inStock} onClick={() => setInStock((v) => !v)}
              className="press glass flex items-center gap-2.5 whitespace-nowrap rounded-full py-2 pl-2 pr-4 text-small">
              <span className={`relative h-5 w-9 rounded-full transition-colors duration-200 ${inStock ? "bg-ink" : "bg-white/15"}`}>
                <span className={`absolute top-0.5 size-4 rounded-full transition-[left,background-color] duration-200 ease-out ${inStock ? "left-[18px] bg-void" : "left-0.5 bg-ink"}`} />
              </span>
              Hide sold
            </button>
            <Dropdown align="right" label={<><span className="text-ash">Sort</span> {sorts[sort]}</>} className="glass rounded-full px-4 py-2.5 text-small">
              {(close) => (Object.keys(sorts) as Sort[]).map((s) => (
                <button key={s} role="menuitem" onClick={() => { setSort(s); close(); }} className={itemClass}>
                  {sorts[s]} {sort === s && <span aria-hidden>✓</span>}
                </button>
              ))}
            </Dropdown>
          </div>
        </div>
      </div>

      <p className="mt-6 text-small tabular-nums text-ash">{list.length} {list.length === 1 ? "piece" : "pieces"}</p>

      {/* cards slide to their new spot when the rack is filtered or sorted */}
      <motion.div layout className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p, i) => (
            <motion.div key={p.slug} layout
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease, delay: Math.min(i, 8) * 0.03 } }}
              exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.15 } }}
              transition={{ layout: { duration: 0.3, ease } }}>
              <ProductCard p={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {list.length === 0 && (
        <div className="glass mt-6 rounded-3xl p-10 text-center">
          <p className="text-ash">Nothing left in this rack.</p>
          <button onClick={() => { setTab("All"); setInStock(false); }} className="press mt-5 whitespace-nowrap rounded-full bg-ink px-6 py-3 font-semibold text-void">See everything</button>
        </div>
      )}
    </>
  );
}
