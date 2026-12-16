import Link from "next/link";
import Image from "next/image";
import { bySlug, products, taka } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { IG } from "@/components/chrome";
import { Title, Rise, Spot, Marquee } from "@/components/motion";

export default function Home() {
  const fresh = products.filter((p) => p.isNew);
  const lead = bySlug("leather-bomber-black")!;
  return (
    <>
      <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden px-5 pb-10 pt-28 sm:pb-14">
        <Image src="/brand/scene.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[62%_25%] opacity-60 grayscale" />
        <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(5_5_6/0.4)_0%,rgb(5_5_6/0.1)_35%,rgb(5_5_6/0.6)_72%,#050506_100%)]" />
        <div className="mx-auto grid w-full max-w-6xl items-end gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <p className="text-small text-ink/70">Thrift · One of one</p>
            <Title text="The Cult" className="mt-3 text-display font-bold" />
            <p className="mt-5 max-w-[34ch] text-ink/75">Thrifted jackets, leather and washed denim, dug out one piece at a time. When it’s gone, it’s gone.</p>
            <Link href="/shop" className="press mt-8 inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-3 pl-7 pr-3 font-semibold text-void hover:bg-white">
              Shop all
              <span className="grid size-8 place-items-center rounded-full bg-void text-ink" aria-hidden>→</span>
            </Link>
          </div>
          <Link href={`/product/${lead.slug}`} className="glass press hidden w-64 items-center gap-3 rounded-3xl p-2 pr-4 md:flex">
            <span className="relative size-16 shrink-0 overflow-hidden rounded-2xl">
              <Image src={lead.image} alt="" fill sizes="64px" className="object-cover" />
            </span>
            <span className="min-w-0">
              <span className="block text-small text-ash">New in</span>
              <span className="block truncate text-small font-medium">{lead.name}</span>
              <span className="block text-small tabular-nums text-ash">{taka(lead.price)}</span>
            </span>
          </Link>
        </div>
      </section>

      <Marquee items={["One of one", "Thrifted in Bangladesh", "For the few", "No restocks", "Cash on delivery"]} />

      <section className="mx-auto max-w-6xl px-5 pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-title font-semibold">New in</h2>
          <Link href="/shop?c=New" className="whitespace-nowrap text-small text-ash hover:text-ink">See all →</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
          {fresh.map((p, i) => <Rise key={p.slug} i={i}><ProductCard p={p} /></Rise>)}
        </div>
      </section>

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
    </>
  );
}
