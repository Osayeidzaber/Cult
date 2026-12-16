"use client";
import { useMemo, useState } from "react";
import { categories, products } from "@/lib/products";
import { ProductCard } from "./product-card";
import { Dropdown, itemClass } from "./dropdown";
import { Rise } from "./motion";

const tabs: string[] = ["All", "New", ...categories];
const sorts = { featured: "Featured", low: "Price: low to high", high: "Price: high to low" } as const;
type Sort = keyof typeof sorts;

export function Shop({ initial = "All" }: { initial?: string }) {
  const [tab, setTab] = useState(tabs.includes(initial) ? initial : "All");
  const [sort, setSort] = useState<Sort>("featured");
  const list = useMemo(() => {
    const l = products.filter((p) => tab === "All" || (tab === "New" ? p.isNew : p.category === tab));
    return sort === "featured" ? l : [...l].sort((a, b) => (sort === "low" ? a.price - b.price : b.price - a.price));
  }, [tab, sort]);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" className="glass flex max-w-full gap-1 overflow-x-auto rounded-full p-1 [scrollbar-width:none]">
          {tabs.map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
              className={`press whitespace-nowrap rounded-full px-4 py-2 text-small font-medium ${tab === t ? "bg-ink text-void" : "text-ink/70 hover:text-ink"}`}>
              {t === "All" ? "Shop all" : t === "New" ? "New in" : t}
            </button>
          ))}
        </div>
        <Dropdown label={<><span className="text-ash">Sort</span> {sorts[sort]}</>} className="glass rounded-full px-4 py-2.5 text-small">
          {(close) => (Object.keys(sorts) as Sort[]).map((s) => (
            <button key={s} role="menuitem" onClick={() => { setSort(s); close(); }} className={itemClass}>
              {sorts[s]} {sort === s && <span aria-hidden>✓</span>}
            </button>
          ))}
        </Dropdown>
      </div>
      <p className="mt-6 text-small text-ash">{list.length} {list.length === 1 ? "piece" : "pieces"}</p>
      <div className="mt-4 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {list.map((p, i) => <Rise key={`${tab}-${sort}-${p.slug}`} i={i}><ProductCard p={p} /></Rise>)}
      </div>
    </>
  );
}
