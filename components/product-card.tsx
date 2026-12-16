import Link from "next/link";
import { Img } from "./img";
import { Product, statusLabel, taka } from "@/lib/products";

const tone = { in: "bg-white text-void", few: "bg-few text-white", out: "bg-void text-ink ring-1 ring-white/20" };
const dot = { in: "bg-emerald-500", few: "bg-white", out: "bg-ash" };

export function StatusPill({ p }: { p: Product }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.75rem] font-semibold shadow-deep-sm sm:text-small ${tone[p.status]}`}>
      <span aria-hidden className={`size-1.5 shrink-0 rounded-full ${dot[p.status]}`} />
      {statusLabel[p.status]}
    </span>
  );
}

export function ProductCard({ p }: { p: Product }) {
  return (
    <Link href={`/product/${p.slug}`} className="group block min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-panel sm:rounded-3xl">
        <Img src={p.image} alt={p.name} fill sizes="(min-width:1024px) 25vw, 50vw" style={p.pos ? { objectPosition: p.pos } : undefined}
          className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${p.status === "out" ? "opacity-60 grayscale" : ""}`} />
        <div className="absolute left-2 top-2 sm:left-3 sm:top-3"><StatusPill p={p} /></div>
      </div>
      <div className="mt-2.5 min-w-0 sm:mt-4 sm:px-1">
        <h3 className="line-clamp-2 text-small font-semibold leading-snug transition-colors group-hover:text-iris sm:text-body">{p.name}</h3>
        <p className="mt-1 text-small font-bold tabular-nums sm:mt-1.5">{taka(p.price)}</p>
        <p className="text-[0.75rem] text-ash sm:text-small">{p.category} · one of one</p>
      </div>
    </Link>
  );
}
