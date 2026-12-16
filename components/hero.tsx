"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react";
import { products, taka } from "@/lib/products";
import { useReady } from "./motion";

const pieces = products.filter((p) => p.status !== "out" && !p.pos);
const ease = [0.16, 1, 0.3, 1] as const;
const up = (d: number) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: d } } });

/** Product-launch style: centred headline, two actions, one big piece that grows as you scroll. */
export function Hero() {
  const ready = useReady();
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);
  useEffect(() => {
    if (!ready) return;
    const t = setInterval(() => setI((n) => (n + 1) % pieces.length), 4000);
    return () => clearInterval(t);
  }, [ready]);
  const p = pieces[i];

  return (
    <section className="relative overflow-hidden bg-void pt-32 md:pt-40">
      {/* soft light behind the piece, like a studio stage */}
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[38%] -z-0 h-[60rem] w-[60rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(255_255_255/0.09),rgb(255_255_255/0.03)_45%,transparent_70%)]" />

      {ready && (
        <div className="relative mx-auto max-w-4xl px-5 text-center">
          <motion.p {...up(0)} className="text-small font-medium text-ash">Drop 04 · Outerwear</motion.p>
          <motion.h1 {...up(0.08)} className="mt-3 text-[clamp(3.25rem,9vw,7.5rem)] font-bold leading-[0.95] tracking-[-0.05em]">
            One of one.<br /><span className="text-ash">Then gone.</span>
          </motion.h1>
          <motion.p {...up(0.18)} className="mx-auto mt-6 max-w-[34ch] text-body text-ink/70 sm:text-[1.15rem]">
            Thrifted jackets, leather and denim. Every piece found by hand, every size sold once.
          </motion.p>
          <motion.div {...up(0.26)} className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link href="/shop" className="press whitespace-nowrap rounded-full bg-ink px-7 py-3 font-semibold text-void transition-colors duration-200 hover:bg-white">Shop all</Link>
            <Link href="/#order" className="group whitespace-nowrap font-medium text-ink/80 transition-colors duration-200 hover:text-ink">
              How ordering works <span aria-hidden className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">›</span>
            </Link>
          </motion.div>
        </div>
      )}

      <div ref={ref} className="relative mx-auto mt-14 max-w-5xl px-5 pb-8 md:mt-20">
        <motion.div style={{ scale, y }} initial={{ opacity: 0 }} animate={ready ? { opacity: 1, transition: { duration: 1, ease, delay: 0.35 } } : {}}
          className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] bg-white/5 shadow-[0_60px_120px_-40px_rgb(0_0_0/0.9)] ring-1 ring-white/10 sm:aspect-[5/4] sm:max-w-none">
          <AnimatePresence initial={false}>
            <motion.div key={p.slug} className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1, transition: { duration: 0.9, ease } }} exit={{ opacity: 0, transition: { duration: 0.5 } }}>
              <Image src={p.image} alt={p.name} fill priority={i === 0} sizes="(min-width:1024px) 960px, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <Link href={`/product/${p.slug}`} className="glass absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-small sm:inset-x-auto sm:left-4 sm:min-w-72">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={p.slug} className="truncate font-medium" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }} exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}>
                {p.name}
              </motion.span>
            </AnimatePresence>
            <span className="shrink-0 tabular-nums text-ash">{taka(p.price)} ›</span>
          </Link>
        </motion.div>
        {/* dots: which piece is on stage, tap to jump */}
        <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Pieces">
          {pieces.map((x, k) => (
            <button key={x.slug} role="tab" aria-selected={k === i} aria-label={x.name} onClick={() => setI(k)}
              className={`h-1.5 rounded-full transition-[width,background-color] duration-300 ease-out ${k === i ? "w-6 bg-ink" : "w-1.5 bg-white/25 hover:bg-white/50"}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
