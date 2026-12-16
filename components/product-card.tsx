import Link from "next/link";
import { Img } from "./img";
import GlareHover from "./rb/GlareHover";
import { Product, statusLabel, taka } from "@/lib/products";

export function ProductCard({ p }: { p: Product }) {
  const out = p.status === "out";
  return (
    <Link href={`/product/${p.slug}`} className="group block min-w-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 sm:rounded-3xl">
        <Img src={p.image} alt={p.name} fill sizes="(min-width:1024px) 25vw, 50vw"
          style={p.pos ? { objectPosition: p.pos } : undefined} className={`object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${out ? "grayscale" : ""}`} />
        <GlareHover width="100%" height="100%" background="transparent" borderColor="transparent" borderRadius="0" glareOpacity={0.25} glareSize={260} transitionDuration={650} className="!absolute inset-0" />
        {p.status !== "in" && (
          <span className={`absolute left-2 top-2 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[0.75rem] font-semibold shadow-[0_4px_14px_rgb(0_0_0/0.45)] sm:left-3 sm:top-3 ${p.status === "few" ? "bg-void text-ink ring-1 ring-white/25" : "bg-white text-void"}`}>
            {p.status === "few" && <span aria-hidden className="relative flex size-1.5"><span className="absolute inset-0 animate-ping rounded-full bg-ink/70" /><span className="relative size-1.5 rounded-full bg-ink" /></span>}
            {statusLabel[p.status]}
          </span>
        )}
      </div>
      <div className="mt-3 min-w-0 px-0.5 sm:flex sm:items-baseline sm:justify-between sm:gap-3">
        <h3 className="line-clamp-2 text-small font-medium leading-snug text-ink/90 sm:truncate sm:text-body">{p.name}</h3>
        <p className="mt-0.5 shrink-0 text-small tabular-nums text-ash sm:mt-0">{taka(p.price)}</p>
      </div>
    </Link>
  );
}
