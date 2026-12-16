import Link from "next/link";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { IG } from "@/components/chrome";
import { Rise, Spot, Velocity, Curve } from "@/components/motion";
import { Hero } from "@/components/hero";
import { Kinds, Manifesto, Feed, Closer } from "@/components/home-sections";

export default function Home() {
  const fresh = products.filter((p) => p.isNew);
  return (
    <>
      <Hero />

      <Curve text="One of one ✦ No restocks ✦ For the few ✦ " />

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-title font-semibold">Just dug out</h2>
          <Link href="/shop?c=New" className="whitespace-nowrap text-small text-ash hover:text-ink">See all →</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {fresh.map((p, i) => <Rise key={p.slug} i={i}><ProductCard p={p} /></Rise>)}
        </div>
      </section>

      <Kinds />
      <Manifesto />

      <section id="order" className="mx-auto max-w-6xl scroll-mt-24 px-5 pt-28">
        <Spot className="glass grid gap-10 rounded-[2rem] p-7 sm:p-10 md:grid-cols-[1fr_1.6fr]">
          <h2 className="text-title font-semibold">How to order</h2>
          <ol className="grid gap-6 sm:grid-cols-3">
            {[
              ["Pick", "Choose your piece and size, then add it to your bag."],
              ["Send", "Place the order with your name, number and address."],
              ["Confirm", "We DM you on Instagram to confirm and arrange delivery."],
            ].map(([t, d], i) => (
              <li key={t}>
                <span className="text-small tabular-nums text-ash">0{i + 1}</span>
                <p className="mt-2 font-semibold">{t}</p>
                <p className="mt-1 text-small text-ash">{d}</p>
              </li>
            ))}
          </ol>
        </Spot>
        <p className="mt-6 text-center text-small text-ash">
          Questions? <a href={IG} className="text-ink underline decoration-white/30 underline-offset-4 hover:decoration-white">DM @enterthe_cult</a>
        </p>
      </section>
      <Feed />
      <div className="pt-32"><Velocity rows={["One of one ✦ No restocks ✦", "Thrifted in Bangladesh ✦ For the few ✦"]} /></div>
      <Closer />
    </>
  );
}
