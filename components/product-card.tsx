import Link from "next/link";
import { Img } from "./img";
import { Product, statusLabel, taka } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  const out = p.status === "out";
  return (
    <Link href={`/product/${p.slug}`} className="group block min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 sm:rounded-3xl">
        <Img src={p.image} alt={p.name} fill sizes="(min-width:1024px) 25vw, 50vw"
          className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${out ? "grayscale" : ""}`} />
        {p.status !== "in" && (
          <span className="glass absolute left-2 top-2 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.75rem] font-medium sm:left-3 sm:top-3">{statusLabel[p.status]}</span>
        )}
      </div>
      <div className="mt-3 flex min-w-0 items-baseline justify-between gap-3 px-0.5">
        <h3 className="truncate text-small font-medium text-ink/90 sm:text-body">{p.name}</h3>
        <p className="shrink-0 text-small tabular-nums text-ash">{taka(p.price)}</p>
      </div>
    </Link>
  );
}
