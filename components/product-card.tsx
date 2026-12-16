import Link from "next/link";
import { Img } from "./img";
import { Product, statusLabel, taka } from "@/lib/products";

/** Quiet card: photo on a raised panel, name and price below. */
export function ProductCard({ p }: { p: Product }) {
  const out = p.status === "out";
  return (
    <Link href={`/product/${p.slug}`} className="group block min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden bg-panel">
        <Img src={p.image} alt={p.name} fill sizes="(min-width:1024px) 25vw, 60vw"
          style={p.pos ? { objectPosition: p.pos } : undefined}
          className={`object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03] ${out ? "opacity-50 grayscale" : ""}`} />
        {p.status !== "in" && (
          <span className="label absolute left-3 top-3 whitespace-nowrap bg-black/75 px-2.5 py-1.5 !text-ink">
            {statusLabel[p.status]}
          </span>
        )}
      </div>
      <div className="mt-4 min-w-0 text-center">
        <h3 className="serif truncate text-[1.35rem] leading-tight">{p.name}</h3>
        <p className="label mt-1.5 tabular-nums">{taka(p.price)}</p>
      </div>
    </Link>
  );
}
