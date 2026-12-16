import Link from "next/link";
import { Img } from "./img";
import { Product, statusLabel, taka } from "@/lib/products";

const tone = { in: "bg-white text-void", few: "bg-white text-void", out: "bg-void text-ink ring-1 ring-white/20" };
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
    <Link href={`/product/${p.slug}`} className="glass group block min-w-0 rounded-[1.25rem] p-1.5 transition-transform sm:rounded-[1.75rem] sm:p-2 duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-panel sm:rounded-3xl">
        <Img src={p.image} alt={p.name} fill sizes="(min-width:1024px) 25vw, 50vw" style={p.pos ? { objectPosition: p.pos } : undefined}
          className={`object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${p.status === "out" ? "opacity-60 grayscale" : ""}`} />
        {p.status === "out" ? (
          <span aria-hidden className="stamp absolute inset-0 m-auto grid h-fit w-fit place-items-center rounded-lg border-[3px] border-white bg-black/40 px-4 py-1 text-[1.6rem] font-extrabold tracking-[0.12em] text-white backdrop-blur-sm">SOLD</span>
        ) : (
          <div className="absolute left-2 top-2 sm:left-3 sm:top-3"><StatusPill p={p} /></div>
        )}
      </div>
      <div className="min-w-0 px-1.5 pb-1.5 pt-2.5 sm:px-2 sm:pb-2 sm:pt-3">
        <h3 className="line-clamp-2 text-small font-semibold leading-snug transition-colors group-hover:text-white sm:text-body">{p.name}</h3>
        <p className="mt-1 text-small font-bold tabular-nums sm:mt-1.5">{taka(p.price)}</p>
        <p className="truncate text-[0.75rem] text-ash sm:text-small">{p.fit.slice(0, 2).map(([k, v]) => `${k} ${v}"`).join(" · ")}</p>
      </div>
    </Link>
  );
}
