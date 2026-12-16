"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "./img";
import { Title, useReady } from "./motion";
import { products, taka } from "@/lib/products";

const pieces = products.filter((p) => p.status === "in" && !p.pos);
const ease = [0.16, 1, 0.3, 1] as const;
const fade = (d: number, on: boolean) => ({ initial: { opacity: 0, y: 16 }, animate: on ? { opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: d } } : {} });

/** Split hero over the faded photo: the name on the left, a glass "on the rack" card on the right. */
export function Hero() {
  const ready = useReady();
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (!ready || hold) return;
    const t = setTimeout(() => setI((n) => (n + 1) % pieces.length), 3800);
    return () => clearTimeout(t);
  }, [ready, hold, i]);
  const p = pieces[i];

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 pb-10 pt-24 text-center">
      <Title align="center" text="THE CULT" className="whitespace-nowrap text-[clamp(3.5rem,14vw,10rem)] font-extrabold leading-[0.9] tracking-[-0.05em]" />
      <motion.p {...fade(0.35, ready)} className="mt-6 max-w-[32ch] text-lead text-ink/75">
        Thrifted one of one, posted by the inch. For the few.
      </motion.p>
      <motion.div {...fade(0.5, ready)} className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link href="/shop" className="press group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-2 pl-6 pr-2 font-semibold text-void hover:bg-white">
          Shop all
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-void text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45">→</span>
        </Link>
        <Link href="/#order" className="press glass whitespace-nowrap rounded-full px-6 py-3.5 font-semibold hover:bg-white/10">How to order</Link>
      </motion.div>

      {/* compact glass strip: the piece on show changes every few seconds; hover holds it */}
      <motion.div {...fade(0.65, ready)} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
        className="glass mt-12 flex w-full max-w-sm items-center gap-3 rounded-[1.5rem] p-2 pr-4 text-left">
        <Link href={`/product/${p.slug}`} className="relative size-16 shrink-0 overflow-hidden rounded-[1rem] bg-white/5">
          <AnimatePresence initial={false}>
            <motion.div key={p.slug} className="absolute inset-0" initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1, transition: { duration: 0.6, ease } }} exit={{ opacity: 0, transition: { duration: 0.3 } }}>
              <Img src={p.image} alt={p.name} fill sizes="64px" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </Link>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={p.slug} className="min-w-0 flex-1" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }} exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}>
            <p className="text-[0.75rem] text-ash">Just in</p>
            <Link href={`/product/${p.slug}`} className="block truncate font-semibold hover:underline">{p.name}</Link>
            <p className="text-small tabular-nums text-ash">{taka(p.price)} · Chest {p.fit[0][1]}&quot;</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex shrink-0 flex-col gap-1.5" role="tablist" aria-label="Pieces">
          {pieces.map((x, k) => (
            <button key={x.slug} role="tab" aria-selected={k === i} aria-label={x.name} onClick={() => setI(k)}
              className={`w-1.5 rounded-full transition-[height,background-color] duration-300 ${k === i ? "h-4 bg-ink" : "h-1.5 bg-white/30 hover:bg-white/60"}`} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
