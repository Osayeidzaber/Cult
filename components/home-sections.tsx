import Link from "next/link";
import Image from "next/image";
import { categories, products } from "@/lib/products";
import { IG, ArrowLink } from "./chrome";
import { Rise, Count, Spot, Racks, Reveal } from "./motion";

const cover: Record<string, string> = { Jackets: "/products/c7.jpg", Tops: "/products/c1.jpg", Bottoms: "/products/c2.jpg", Extras: "/brand/scene.jpg" };

/** Shop by kind: three big tiles, the photo slowly pushes in on hover. */
export function Kinds() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-28">
      <h2 className="text-title font-semibold">Shop by kind</h2>
      <div className="mt-8 hidden [@media(hover:hover)]:block">
        <Racks items={categories.map((c) => ({ text: c, link: `/shop?c=${c}`, image: cover[c] }))} />
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 [@media(hover:hover)]:hidden">
        {categories.map((c, i) => (
          <Rise key={c} i={i}>
            <Link href={`/shop?c=${c}`} className="group relative block aspect-[4/5] overflow-hidden rounded-3xl ring-1 ring-white/10 sm:aspect-[3/4]">
              <Image src={cover[c]} alt="" fill sizes="(min-width:640px) 33vw, 100vw" className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105" />
              <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(5_5_6/0.85)_0%,rgb(5_5_6/0.2)_45%,rgb(5_5_6/0)_70%)]" />
              <span className="absolute inset-x-5 bottom-5 flex items-end justify-between">
                <span>
                  <span className="block text-title font-semibold">{c}</span>
                  <span className="text-small text-ash">{products.filter((p) => p.category === c).length} pieces</span>
                </span>
                <span aria-hidden className="grid size-11 place-items-center rounded-full bg-ink text-void transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45">→</span>
              </span>
            </Link>
          </Rise>
        ))}
      </div>
    </section>
  );
}

/** The rules of the shop, said once and big. */
export function Manifesto() {
  const stats: [number, string, string][] = [[6235, "", "people in the cult"], [1, "", "of each piece"], [0, "", "restocks, ever"]];
  return (
    <section className="mx-auto max-w-6xl px-5 pt-32">
      <div className="max-w-[20ch] text-[clamp(2rem,5.5vw,4.25rem)] font-bold leading-[1.02] tracking-[-0.04em]">
        <Reveal>We don’t restock. We find it, shoot it, post it. Then it’s someone’s.</Reveal>
      </div>
      <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
        {stats.map(([n, s, l]) => (
          <div key={l}>
            <dd className="text-title font-bold"><Count to={n} suffix={s} /></dd>
            <dt className="mt-1 text-small text-ash">{l}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** From the feed: their own posts, straight to Instagram. */
export function Feed() {
  const shots = ["/products/c5.jpg", "/products/c1.jpg", "/products/c8.jpg", "/products/c2.jpg", "/products/c6.jpg", "/brand/scene.jpg"];
  return (
    <section className="mx-auto max-w-6xl px-5 pt-32">
      <Spot className="glass rounded-[2rem] p-5 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-title font-semibold">From the feed</h2>
            <p className="mt-2 text-small text-ash">New finds land on Instagram first.</p>
          </div>
          <a href={IG} className="press whitespace-nowrap rounded-full bg-white/10 px-5 py-2.5 text-small font-medium transition-colors duration-200 hover:bg-white/20">@enterthe_cult ↗</a>
        </div>
        <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {shots.map((s, i) => (
            <Rise key={s} i={i}>
              <a href={IG} aria-label="Open on Instagram" className="group relative block aspect-square overflow-hidden rounded-2xl">
                <Image src={s} alt="" fill sizes="(min-width:640px) 16vw, 33vw" className="object-cover transition-[transform,filter] duration-500 ease-out group-hover:scale-110 group-hover:brightness-75" />
              </a>
            </Rise>
          ))}
        </div>
      </Spot>
    </section>
  );
}

export function Closer() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-32 text-center">
      <p className="text-small text-ash">Still thinking about it?</p>
      <p className="mx-auto mt-3 max-w-[16ch] text-[clamp(2.25rem,6vw,4.75rem)] font-bold leading-[1] tracking-[-0.04em]">Someone else isn’t.</p>
      <div className="mt-8"><ArrowLink href="/shop">Shop all</ArrowLink></div>
    </section>
  );
}
