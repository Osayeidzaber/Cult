"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Img } from "./img";
import { Mesh } from "./mesh";
import { Title, useReady } from "./motion";
import { bySlug, taka } from "@/lib/products";

const slides = ["leather-bomber-black", "canvas-work-jacket-tan", "denim-bomber-light"].map((s) => bySlug(s)!);
// where each card sits in the fan: front, left, right
const seats = [
  { x: "0%", y: 0, rotate: 0, scale: 1, z: 3, dim: 0 },
  { x: "-46%", y: 28, rotate: -9, scale: 0.86, z: 2, dim: 0.35 },
  { x: "46%", y: 28, rotate: 9, scale: 0.86, z: 1, dim: 0.35 },
];
const spring = { type: "spring", stiffness: 170, damping: 24, mass: 0.9 } as const;
const fade = (d: number, on: boolean) => ({ initial: { opacity: 0, y: 14 }, animate: on ? { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const, delay: d } } : {} });

export function Hero() {
  const [front, setFront] = useState(0);
  const [hold, setHold] = useState(false);
  const ready = useReady();
  useEffect(() => {
    if (hold || !ready) return;
    const t = setTimeout(() => setFront((n) => (n + 1) % slides.length), 4200);
    return () => clearTimeout(t);
  }, [front, hold, ready]);
  const p = slides[front];

  return (
    <section className="wash relative flex min-h-[100svh] flex-col overflow-hidden pt-24 md:pt-28">
      <Mesh />

      <div className="mx-auto w-full max-w-7xl px-5 text-center">
        <Title align="center" text="One of one. Then it’s gone." className="mx-auto max-w-[15ch] text-display font-bold text-balance" />
      </div>

      {/* the fan: tap a side card to bring it forward, tap the front one to open it */}
      <div className="relative mx-auto mt-8 grid w-full max-w-5xl flex-1 place-items-center px-5 md:mt-4"
        onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <div className="relative aspect-[4/5] w-[min(17rem,60vw)] md:w-[18.5rem]">
          {slides.map((s, k) => {
            const seat = seats[(k - front + slides.length) % slides.length];
            return (
              <motion.button key={s.slug} type="button" aria-label={k === front ? `View ${s.name}` : `Show ${s.name}`}
                onClick={() => (k === front ? (location.href = `/product/${s.slug}`) : setFront(k))}
                initial={{ opacity: 0, y: 80, scale: 0.9 }}
                animate={ready ? { opacity: 1, x: seat.x, y: seat.y, rotate: seat.rotate, scale: seat.scale } : {}}
                transition={spring}
                whileHover={seat.z === 3 ? { y: -6 } : { scale: seat.scale + 0.03 }}
                whileTap={{ scale: seat.scale - 0.03 }}
                style={{ zIndex: seat.z }}
                className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-panel shadow-deep ring-1 ring-white/10">
                <Img src={s.image} alt="" fill priority sizes="340px" className="object-cover" />
                <span aria-hidden className="absolute inset-0 bg-black transition-opacity duration-500" style={{ opacity: seat.dim }} />
              </motion.button>
            );
          })}
          <div className="absolute -bottom-12 left-1/2 z-10 w-max -translate-x-1/2 text-center">
            <motion.p key={p.slug} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }} className="text-small">
              <span className="font-semibold">{p.name}</span><span className="text-ash"> · {taka(p.price)}</span>
            </motion.p>
          </div>
        </div>
      </div>

      {/* foot: what it is · the action · the proof */}
      <div className="mx-auto mt-14 grid w-full max-w-7xl items-end gap-6 px-5 pb-8 md:grid-cols-3 md:pb-10">
        <motion.p {...fade(0.3, ready)} className="max-w-[34ch] text-center text-small text-ink/70 md:text-left">
          Thrifted jackets, denim and graphics from Dhaka. Every piece exists once. Cash on delivery.
        </motion.p>
        <motion.div {...fade(0.45, ready)} className="flex justify-center">
          <Link href="/shop" className="press group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-2 pl-7 pr-2 text-small font-semibold text-void shadow-deep hover:bg-white">
            Shop all
            <span aria-hidden className="grid size-10 place-items-center rounded-full bg-void text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45">
              <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
            </span>
          </Link>
        </motion.div>
        <motion.p {...fade(0.55, ready)} className="text-center text-small text-ash md:text-right">
          <span className="font-semibold text-ink">6,235</span> in the cult on Instagram
        </motion.p>
      </div>
    </section>
  );
}
