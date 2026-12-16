"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/components/cart";
import { Img } from "@/components/img";
import { IG } from "@/components/chrome";
import { bySlug, taka } from "@/lib/products";
import StarBorder from "@/components/rb/StarBorder";

const DELIVERY = { dhaka: 80, outside: 150 } as const;
const field = "glass w-full rounded-2xl px-4 py-3 text-body placeholder:text-ash/70 focus:border-white/40 focus:outline-none";

export default function CartPage() {
  const { lines, ready, setQty, remove, undo, removed, clear } = useCart();
  const [zone, setZone] = useState<keyof typeof DELIVERY>("dhaka");
  const [code, setCode] = useState<string | null>(null);
  const items = lines.flatMap((l, i) => { const p = bySlug(l.slug); return p ? [{ ...l, p, i }] : []; });
  const subtotal = items.reduce((s, x) => s + x.p.price * x.qty, 0);


  if (code) return (
    <section className="mx-auto max-w-xl px-5 pt-36 text-center">
      <h1 className="text-title font-semibold">Order sent.</h1>
      <p className="mt-4 text-ash">Your order code is <span className="font-semibold tabular-nums text-ink">{code}</span>. We'll DM you on Instagram to confirm and arrange delivery.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <a href={IG} className="press whitespace-nowrap rounded-full bg-ink px-6 py-3 font-semibold text-void hover:bg-white">Open Instagram</a>
        <Link href="/shop" className="press glass whitespace-nowrap rounded-full px-6 py-3 font-medium hover:bg-white/10">Keep shopping</Link>
      </div>
    </section>
  );

  return (
    <section className="mx-auto max-w-6xl px-5 pt-32">
      <h1 className="text-display font-bold">Bag</h1>
      <ol aria-label="Checkout steps" className="mt-6 flex items-center gap-2 text-small">
        {["Bag", "Delivery", "Confirmed by DM"].map((t, i) => (
          <li key={t} className="flex items-center gap-2">
            <span className={`grid size-6 place-items-center rounded-full text-[0.7rem] font-bold ${i === 0 ? "bg-ink text-void" : "bg-white/10 text-ash"}`}>{i + 1}</span>
            <span className={i === 0 ? "text-ink" : "text-ash"}>{t}</span>
            {i < 2 && <span aria-hidden className="h-px w-6 bg-white/15" />}
          </li>
        ))}
      </ol>

      {!ready ? (
        <div className="mt-10 space-y-3" aria-busy="true" aria-label="Loading your bag">
          {[0, 1].map((k) => <div key={k} className="skeleton h-32 rounded-3xl" />)}
        </div>
      ) : items.length === 0 ? (
        <div className="glass mt-10 rounded-3xl p-10 text-center">
          <p className="text-ash">Your bag is empty.</p>
          <Link href="/shop" className="press mt-6 inline-flex whitespace-nowrap rounded-full bg-ink px-6 py-3 font-semibold text-void hover:bg-white">Shop all</Link>
          {removed && <button onClick={undo} className="mt-4 block w-full text-small text-ash underline underline-offset-4 hover:text-ink">Undo remove</button>}
        </div>
      ) : (
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-12">
          <ul className="space-y-3">
            {items.map((x) => (
              <li key={`${x.slug}-${x.size}`} className="glass flex gap-4 rounded-3xl p-3">
                <Link href={`/product/${x.slug}`} className="relative aspect-[4/5] w-24 shrink-0 overflow-hidden rounded-2xl sm:w-28">
                  <Img src={x.p.image} alt={x.p.name} fill sizes="112px" className="object-cover" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col py-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate font-medium">{x.p.name}</p>
                      <p className="text-small text-ash">Size {x.size}</p>
                    </div>
                    <p className="shrink-0 tabular-nums">{taka(x.p.price * x.qty)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-3">
                    <div className="glass flex items-center rounded-full">
                      <button aria-label="One less" onClick={() => setQty(x.i, x.qty - 1)} disabled={x.qty <= 1} className="press grid size-9 place-items-center rounded-full disabled:opacity-30">−</button>
                      <span className="w-6 text-center text-small tabular-nums">{x.qty}</span>
                      <button aria-label="One more" onClick={() => setQty(x.i, x.qty + 1)} disabled={x.qty >= 5} className="press grid size-9 place-items-center rounded-full disabled:opacity-30">+</button>
                    </div>
                    <button onClick={() => remove(x.i)} className="text-small text-ash hover:text-ink">Remove</button>
                  </div>
                </div>
              </li>
            ))}
            {removed && (
              <li className="pop flex items-center justify-between rounded-3xl border border-dashed border-white/15 px-5 py-4 text-small text-ash">
                Removed {bySlug(removed.line.slug)?.name}
                <button onClick={undo} className="font-medium text-ink hover:underline">Undo</button>
              </li>
            )}
          </ul>

          <form className="glass h-fit space-y-4 rounded-[2rem] p-6 lg:sticky lg:top-24"
            onSubmit={(e) => { e.preventDefault(); setCode("CULT-" + Math.random().toString(36).slice(2, 7).toUpperCase()); clear(); }}>
            <h2 className="font-semibold">Delivery</h2>
            <input required name="name" autoComplete="name" placeholder="Full name" className={field} />
            <input required name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern="^(\+?88)?01[3-9]\d{8}$" title="A Bangladeshi mobile number, e.g. 01712345678" placeholder="Phone (01XXXXXXXXX)" className={field} />
            <input name="ig" placeholder="Instagram handle (optional)" className={field} />
            <textarea required name="address" rows={3} autoComplete="street-address" placeholder="Full address" className={`${field} resize-none`} />
            <div role="radiogroup" aria-label="Delivery area" className="glass grid grid-cols-2 gap-1 rounded-full p-1">
              {(["dhaka", "outside"] as const).map((z) => (
                <button key={z} type="button" role="radio" aria-checked={zone === z} onClick={() => setZone(z)}
                  className={`press whitespace-nowrap rounded-full py-2 text-small font-medium ${zone === z ? "bg-ink text-void" : "text-ink/70"}`}>
                  {z === "dhaka" ? "Inside Dhaka" : "Outside Dhaka"}
                </button>
              ))}
            </div>
            <dl className="space-y-2 border-t border-white/10 pt-4 text-small">
              <div className="flex justify-between"><dt className="text-ash">Subtotal</dt><dd className="tabular-nums">{taka(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-ash">Delivery</dt><dd className="tabular-nums">{taka(DELIVERY[zone])}</dd></div>
              <div className="flex justify-between pt-2 text-body font-semibold"><dt>Total</dt><dd className="tabular-nums">{taka(subtotal + DELIVERY[zone])}</dd></div>
            </dl>
            <StarBorder as="div" color="#ffffff" duration={5} radius={999} className="w-full"><button className="press w-full whitespace-nowrap rounded-full bg-ink py-4 font-semibold text-void hover:bg-white">Place order · cash on delivery</button></StarBorder>
          </form>
        </div>
      )}
    </section>
  );
}
