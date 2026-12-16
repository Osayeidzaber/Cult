import Link from "next/link";
import Image from "next/image";
import { categories, products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { IG } from "@/components/chrome";
import { Rise, Reveal, Count } from "@/components/motion";
import { Hero } from "@/components/hero";

const cover: Record<string, string> = { Jackets: "/products/c7.jpg", Tops: "/products/c1.jpg", Bottoms: "/products/c2.jpg", Extras: "/brand/scene.jpg" };

function Head({ title, sub, href }: { title: string; sub?: string; href?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        {sub && <p className="label">{sub}</p>}
        <h2 className="mt-4 text-title">{title}</h2>
      </div>
      {href && <Link href={href} className="label whitespace-nowrap underline decoration-ink/20 underline-offset-8 transition-colors duration-500 hover:text-ink">View all</Link>}
    </div>
  );
}

export default function Home() {
  const fresh = products.filter((p) => p.isNew);
  return (
    <>
      <Hero />

      {/* the latest: a horizontal rail, swipe on phones */}
      <section className="pt-40">
        <div className="mx-auto max-w-6xl px-5"><Head title="Recently found" sub="New arrivals" href="/shop?c=New" /></div>
        <div className="rail mt-10 flex gap-4 overflow-x-auto px-5 pb-4 sm:gap-5 xl:px-[calc((100vw-72rem)/2+1.25rem)]">
          {fresh.map((p, i) => (
            <Rise key={p.slug} i={i} className="w-[68vw] shrink-0 sm:w-72"><ProductCard p={p} /></Rise>
          ))}
        </div>
      </section>

      {/* categories: big calm tiles, the photo eases in on hover */}
      <section className="mx-auto max-w-6xl px-5 pt-40">
        <Head title="The collection" sub="By kind" />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Rise key={c} i={i}>
              <Link href={`/shop?c=${c}`} className="group relative block aspect-[3/4] overflow-hidden bg-panel">
                <Image src={cover[c]} alt="" fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.75)_0%,rgb(0_0_0/0.15)_45%,transparent_70%)]" />
                <span className="absolute inset-x-5 bottom-5">
                  <span className="serif block text-[1.9rem] leading-none">{c}</span>
                  <span className="label mt-2 block">{products.filter((p) => p.category === c).length} pieces</span>
                </span>
              </Link>
            </Rise>
          ))}
        </div>
      </section>

      {/* the statement: words light up as you read down */}
      <section className="mx-auto max-w-6xl px-5 pt-48">
        <div className="serif mx-auto max-w-[24ch] text-center text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.1]">
          <Reveal>We don’t restock. We find it, shoot it, post it. Then it’s someone’s.</Reveal>
        </div>
        <dl className="mx-auto mt-20 grid max-w-3xl grid-cols-3 gap-4 border-t border-ink/10 pt-10 text-center">
          {([[6235, "people in the cult"], [1, "of each piece"], [0, "restocks, ever"]] as [number, string][]).map(([n, l]) => (
            <div key={l}>
              <dd className="serif text-[clamp(2.25rem,5vw,3.75rem)] leading-none"><Count to={n} /></dd>
              <dt className="label mt-3">{l}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* how to order: three raised panels */}
      <section id="order" className="mx-auto max-w-6xl scroll-mt-20 px-5 pt-48">
        <Head title="How to acquire a piece" sub="Ordering" />
        <ol className="mt-10 grid gap-4 md:grid-cols-3">
          {[
            ["Pick", "Choose your piece and size, then add it to your bag."],
            ["Send", "Place the order with your name, number and address."],
            ["Confirm", "We DM you on Instagram and you pay cash on delivery."],
          ].map(([t, d], i) => (
            <Rise key={t} i={i}>
              <li className="h-full list-none border-t border-ink/15 pt-8">
                <span className="label tabular-nums">0{i + 1}</span>
                <p className="serif mt-6 text-[2rem] leading-none">{t}</p>
                <p className="mt-4 max-w-[30ch] text-ash">{d}</p>
              </li>
            </Rise>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-48 text-center">
        <h2 className="text-display">For the <em className="italic">few.</em></h2>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
          <Link href="/shop" className="press whitespace-nowrap border border-ink/30 px-9 py-4 text-[0.75rem] uppercase tracking-[0.28em] transition-colors duration-500 hover:bg-ink hover:text-void">Shop all</Link>
          <a href={IG} className="label whitespace-nowrap underline decoration-ink/20 underline-offset-8 hover:text-ink">@enterthe_cult</a>
        </div>
      </section>
    </>
  );
}
