"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { products, taka } from "@/lib/products";
import { Title, useReady } from "./motion";
import { ArrowLink } from "./chrome";

const pieces = products.filter((p) => p.status !== "out" && !p.pos);
const HOLD = 3800;
const ease = [0.16, 1, 0.3, 1] as const;

/** Minimal editorial hero: black, the name, one framed piece at a time. */
export function Hero() {
  const ready = useReady();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (!ready || paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % pieces.length), HOLD);
    return () => clearTimeout(t);
  }, [ready, paused, i]);
  const p = pieces[i];
  const show = (d: number) => `transition-[opacity,transform] duration-700 ease-out ${ready ? "opacity-100" : "translate-y-3 opacity-0"}` + ` ${d === 200 ? "delay-200" : d === 300 ? "delay-300" : d === 500 ? "delay-500" : "delay-700"}`;

  return (
    <section className="bg-void">
      <div className="mx-auto grid min-h-svh max-w-6xl items-end gap-8 px-5 pb-10 pt-20 md:grid-cols-[1fr_0.8fr] md:items-center md:gap-16 md:pb-16 md:pt-28">
        <div className="order-2 md:order-1">
          <p className={`text-small text-ash ${show(200)}`}>Thrift — one of one — Dhaka</p>
          <Title text="The Cult" className="mt-4 text-display font-bold" />
          <p className={`mt-6 max-w-[28ch] text-ink/70 ${show(500)}`}>Pieces we dig out one at a time. One of each size, never restocked.</p>
          <div className={`mt-10 ${show(700)}`}><ArrowLink href="/shop">Shop all</ArrowLink></div>
        </div>

        <figure className={`order-1 md:order-2 ${show(300)}`} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
          <Link href={`/product/${p.slug}`} className="group relative block aspect-[5/4] overflow-hidden rounded-[1.75rem] bg-white/5 sm:aspect-[4/5]">
            <AnimatePresence initial={false}>
              <motion.div key={p.slug} className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1, transition: { duration: 0.9, ease } }} exit={{ opacity: 0, transition: { duration: 0.5 } }}>
                <Image src={p.image} alt={p.name} fill priority={i === 0} sizes="(min-width:768px) 40vw, 100vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]" />
              </motion.div>
            </AnimatePresence>
          </Link>
          <figcaption className="mt-4 flex items-center gap-4 text-small">
            <span className="tabular-nums text-ash">{String(i + 1).padStart(2, "0")} / {String(pieces.length).padStart(2, "0")}</span>
            <span className="relative h-px flex-1 overflow-hidden bg-white/15">
              {ready && <span key={`${i}-${paused}`} className="absolute inset-y-0 left-0 bg-ink" style={{ animation: paused ? "none" : `fill ${HOLD}ms linear forwards`, width: paused ? "100%" : undefined }} />}
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={p.slug} className="whitespace-nowrap"
                initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }} exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}>
                {p.name} <span className="tabular-nums text-ash">{taka(p.price)}</span>
              </motion.span>
            </AnimatePresence>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
