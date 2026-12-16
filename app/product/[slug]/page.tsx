import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/img";
import { AddForm } from "@/components/add-form";
import { Tilt } from "@/components/tilt";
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
  const more = products.filter((x) => x.slug !== p.slug).sort((a) => (a.category === p.category ? -1 : 1)).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-5 pb-20 pt-24 sm:pb-0 md:pt-28">
      <nav aria-label="Breadcrumb" className="text-small text-ash">
        <Link href="/shop" className="hover:text-ink">Shop</Link>
        <span className="mx-2">/</span>
        <Link href={`/shop?c=${p.category}`} className="hover:text-ink">{p.category}</Link>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-[1.15fr_1fr] md:gap-14">
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10 md:sticky md:top-24 md:self-start">
          <div className="absolute inset-0 hidden [@media(hover:hover)]:block"><Tilt src={p.image} alt={p.name} /></div>
          <div className="[@media(hover:hover)]:hidden"><Img src={p.image} alt={p.name} style={p.pos ? { objectPosition: p.pos } : undefined} fill priority sizes="(min-width:768px) 55vw, 100vw" className={`object-cover ${p.status === "out" ? "grayscale" : ""}`} /></div>
        </div>

        <div className="min-w-0 md:pt-4">
          <p className="text-small text-ash">{statusLabel[p.status]}</p>
          <h1 className="mt-2 text-title font-semibold">{p.name}</h1>
          <p className="mt-3 text-title font-medium tabular-nums text-ink/80">{taka(p.price)}</p>
          <p className="mt-6 max-w-[48ch] text-ink/75">{p.note}</p>
          <ul className="mt-6 flex flex-wrap gap-2 text-small">
            {["One of one", "Cash on delivery", "2–5 day delivery"].map((t) => <li key={t} className="glass rounded-full px-3 py-1.5 text-ink/80">{t}</li>)}
          </ul>

          <div className="mt-8"><AddForm p={p} /></div>

          <a href="https://ig.me/m/enterthe_cult" className="mt-6 inline-flex items-center gap-2 text-small text-ash underline decoration-white/20 underline-offset-4 transition-colors duration-200 hover:text-ink">Ask about fit or more photos on Instagram ↗</a>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {[
              ["Delivery", "Inside Dhaka in 2–3 days, outside Dhaka in 3–5 days. Cash on delivery."],
              ["Fit", "Boxy and slightly cropped. Size down for a closer fit."],
              ["Care", "Cold wash inside out. Hang dry, no tumble."],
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
        <h2 className="text-title font-semibold">You might also like</h2>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {more.map((x, i) => <Rise key={x.slug} i={i}><ProductCard p={x} /></Rise>)}
        </div>
      </section>
    </div>
  );
}
