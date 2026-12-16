import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/img";
import { AddForm } from "@/components/add-form";
import { ProductCard } from "@/components/product-card";
import { Rise } from "@/components/motion";
import { bySlug, products, statusLabel, taka } from "@/lib/products";

export const instant = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  return { title: p ? `${p.name} — THE CULT` : "THE CULT" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const more = products.filter((x) => x.slug !== p.slug).sort((a) => (a.category === p.category ? -1 : 1)).slice(0, 3);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:pb-0 md:pt-28">
      <nav aria-label="Breadcrumb" className="text-small text-ash">
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?c=${p.category}`} className="hover:text-ink">{p.category}</Link>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-[1.15fr_1fr] md:gap-14">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-panel md:sticky md:top-20 md:self-start">
          <Img src={p.image} alt={p.name} style={p.pos ? { objectPosition: p.pos } : undefined} fill priority sizes="(min-width:768px) 55vw, 100vw" className={`object-cover ${p.status === "out" ? "opacity-50 grayscale" : ""}`} />
        </div>

        <div className="min-w-0 md:pt-4">
          <p className="text-small text-ash">{statusLabel[p.status]}</p>
          <h1 className="mt-2 text-[clamp(2rem,4vw,3rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{p.name}</h1>
          <p className="mt-3 text-lead tabular-nums text-ink/80">{taka(p.price)}</p>
          <p className="mt-6 max-w-[48ch] text-ink/75">{p.note}</p>
          <dl className="mt-6 grid max-w-sm grid-cols-3 gap-2">
            {p.fit.map(([k, v], i) => (
              <Rise key={k} i={i}>
                <div className="rounded-2xl border border-white/10 bg-panel px-3 py-3">
                  <dt className="text-[0.75rem] text-ash">{k}</dt>
                  <dd className="mt-0.5 font-bold tabular-nums">{v}&quot;</dd>
                </div>
              </Rise>
            ))}
          </dl>
          <ul className="mt-6 flex flex-wrap gap-2 text-small">
            {["One of one", "Measured in inches", "Cash on delivery"].map((t) => <li key={t} className="rounded-full bg-panel px-3 py-1.5 text-ink/80">{t}</li>)}
          </ul>

          <div className="mt-8"><AddForm p={p} /></div>

          <a href="https://ig.me/m/enterthe_cult" className="mt-6 inline-flex items-center gap-2 text-small text-ash underline decoration-white/20 underline-offset-4 transition-colors duration-200 hover:text-ink">Ask about fit or more photos on Instagram ↗</a>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {[
              ["Delivery", "Inside Dhaka in 2–3 days, outside Dhaka in 3–5 days. Cash on delivery."],
              ["How to check fit", "Lay a jacket you own flat. Measure armpit to armpit and double it for chest, then collar to hem for length."],
              ["Condition", "Thrifted and cleaned before posting. Any marks are shown in the photos. Ask for more on Instagram."],
            ].map(([t, d]) => (
              <details key={t} className="group py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between text-small font-medium">
                  {t}<span aria-hidden className="text-ash transition-transform duration-200 group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-small text-ash">{d}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <section className="pt-24">
        <h2 className="text-title font-semibold">You might also like.</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {more.map((x, i) => <Rise key={x.slug} i={i}><ProductCard p={x} /></Rise>)}
        </div>
      </section>
    </div>
  );
}
