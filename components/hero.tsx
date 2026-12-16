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
    <section className="relative flex min-h-[100svh] flex-col justify-end pt-24">
      <div className="mx-auto grid w-full max-w-6xl items-end gap-10 px-5 pb-10 md:grid-cols-[1.25fr_1fr] md:pb-14">
        <div>
          <motion.p {...fade(0, ready)} className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-small text-ink/80">
            <span aria-hidden className="relative flex size-2"><span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" /><span className="relative size-2 rounded-full bg-emerald-400" /></span>
            {pieces.length} pieces on the rack
          </motion.p>
          <Title text="THE CULT" className="mt-6 text-[clamp(4rem,13vw,10rem)] font-extrabold leading-[0.85] tracking-[-0.05em]" />
          <motion.p {...fade(0.35, ready)} className="mt-6 max-w-[32ch] text-lead text-ink/75">
            Thrifted one of one, posted by the inch. For the few.
          </motion.p>
          <motion.div {...fade(0.5, ready)} className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/shop" className="press group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-2 pl-6 pr-2 font-semibold text-void hover:bg-white">
              Shop all
              <span aria-hidden className="grid size-9 place-items-center rounded-full bg-void text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45">→</span>
            </Link>
            <Link href="/#order" className="press glass whitespace-nowrap rounded-full px-6 py-3.5 font-semibold hover:bg-white/10">How to order</Link>
          </motion.div>
        </div>

        {/* glass card: the piece on show changes every few seconds; hover holds it */}
        <motion.div {...fade(0.3, ready)} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}
          className="glass rounded-[2rem] p-3 md:justify-self-end md:w-[22rem]">
          <Link href={`/product/${p.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-white/5">
            <AnimatePresence initial={false}>
              <motion.div key={p.slug} className="absolute inset-0" initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1, transition: { duration: 0.8, ease } }} exit={{ opacity: 0, transition: { duration: 0.4 } }}>
                <Img src={p.image} alt={p.name} fill priority sizes="352px" className="object-cover" />
              </motion.div>
            </AnimatePresence>
          </Link>
          <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={p.slug} className="min-w-0" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }} exit={{ opacity: 0, y: -8, transition: { duration: 0.15 } }}>
                <p className="truncate font-semibold">{p.name}</p>
                <p className="text-small text-ash">{taka(p.price)} · Chest {p.fit[0][1]}&quot;</p>
              </motion.div>
            </AnimatePresence>
            <div className="flex shrink-0 gap-1.5" role="tablist" aria-label="Pieces">
              {pieces.map((x, k) => (
                <button key={x.slug} role="tab" aria-selected={k === i} aria-label={x.name} onClick={() => setI(k)}
                  className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ${k === i ? "w-5 bg-ink" : "w-1.5 bg-white/30 hover:bg-white/60"}`} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
