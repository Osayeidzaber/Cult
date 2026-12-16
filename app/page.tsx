import Link from "next/link";
import Image from "next/image";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { IG } from "@/components/chrome";
import { Mesh } from "@/components/mesh";
import { Rise, Count, Spot, Heading } from "@/components/motion";
import { Hero } from "@/components/hero";

const cover: Record<string, string> = { Jackets: "/products/c7.jpg", Tops: "/products/c1.jpg", Bottoms: "/products/c2.jpg", Extras: "/brand/scene.jpg" };
const steps = [
  ["Check the inches", "Every piece is one size. Match the chest and length to a jacket you already own."],
  ["Place the order", "Your name, number and address. First to order gets it."],
  ["We DM to confirm", "We message you on Instagram, mark it SOLD, then deliver. Cash at your door."],
];

export default function Home() {
  const fresh = products.filter((p) => p.isNew);
  return (
    <>
      <Hero />

      <section>
        <div className="glass mx-auto grid max-w-6xl grid-cols-3 divide-x divide-white/10 rounded-3xl sm:mx-auto mx-3">
          {([[6236, "", "in the cult"], [43, "K", "likes on one sweatshirt"], [0, "", "restocks, ever"]] as [number, string, string][]).map(([n, s, l]) => (
            <div key={l} className="px-3 py-8 text-center sm:py-10">
              <p className="text-title font-bold tabular-nums"><Count to={n} suffix={s} /></p>
              <p className="mt-1 text-small text-ash">{l}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 overflow-hidden border-y border-white/10 bg-white/[0.04] py-3 text-ink backdrop-blur-md text-small font-bold tracking-[0.15em]">
          <div className="marquee">
            {[0, 1].map((k) => (
              <p key={k} aria-hidden={k === 1} className="flex shrink-0 gap-8 pr-8 whitespace-nowrap">
                {["ONE OF ONE", "NO RESTOCKS", "MEASURED IN INCHES", "CASH ON DELIVERY", "DM TO CONFIRM", "FOR THE FEW"].map((t) => <span key={t}>{t} ✦</span>)}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-24">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
          <h2 className="text-title font-bold"><Heading text="Just dug out" /></h2>
          <Link href="/shop?c=New" className="whitespace-nowrap text-small font-semibold text-ash hover:text-ink">See all new →</Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {[...fresh, ...products.filter((p) => !p.isNew)].slice(0, 6).map((p, i) => <Rise key={p.slug} i={i}><ProductCard p={p} /></Rise>)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-32">
        <h2 className="text-title font-bold"><Heading text="Shop by kind" /></h2>
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Rise key={c} i={i}>
              <Link href={`/shop?c=${c}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl bg-panel ring-1 ring-white/10">
                <Image src={cover[c]} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]" />
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.8)_0%,rgb(0_0_0/0.2)_45%,transparent_70%)]" />
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-2 sm:inset-x-5 sm:bottom-5">
                  <span className="min-w-0">
                    <span className="block text-lead font-bold">{c}</span>
                    <span className="text-small text-ink/70">{products.filter((p) => p.category === c).length} pieces</span>
                  </span>
                  <span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-ink text-void transition-transform duration-300 group-hover:-rotate-45">→</span>
                </span>
              </Link>
            </Rise>
          ))}
        </div>
      </section>

      <section id="order" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-32">
        <h2 className="max-w-[14ch] text-title font-bold"><Heading text="Ordering, in three steps" /></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Rise key={t} i={i}>
              <Spot className="glass h-full rounded-3xl p-7">
                <span className="grid size-10 place-items-center rounded-full bg-ink text-small font-bold text-void">{i + 1}</span>
                <p className="mt-8 text-lead font-bold">{t}</p>
                <p className="mt-2 text-small text-ash">{d}</p>
              </Spot>
            </Rise>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-32">
        <div className="wash grid items-end gap-8 rounded-[2rem] p-7 sm:p-10 md:grid-cols-[1.3fr_1fr] md:p-12">
          <Mesh />
          <div>
            <h2 className="max-w-[16ch] text-title font-bold">New pieces drop on Instagram first.</h2>
            <p className="mt-4 max-w-[40ch] text-small text-ink/70">Follow to see them before they hit the site. DM us for fit, measurements or more photos.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <a href={IG} className="press whitespace-nowrap rounded-full bg-ink px-6 py-3.5 text-small font-semibold text-void hover:bg-white">Follow @enterthe_cult</a>
            <a href="https://ig.me/m/enterthe_cult" className="press whitespace-nowrap rounded-full border border-white/20 px-6 py-3.5 text-small font-semibold hover:bg-white/10">Send a DM</a>
          </div>
        </div>
      </section>
    </>
  );
}
