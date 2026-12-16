"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Img } from "./img";
import { Title, useReady } from "./motion";
import { products, taka } from "@/lib/products";

const fan = ["boxy-leather-jacket", "canvas-work-jacket", "boxy-denim-jacket"].map((s) => products.find((p) => p.slug === s)!);
// where each card sits: front, left, right
const seats = [
  { x: "0%", y: 0, rotate: 0, scale: 1, z: 3, dim: 0 },
  { x: "-62%", y: 22, rotate: -10, scale: 0.84, z: 2, dim: 0.4 },
  { x: "62%", y: 22, rotate: 10, scale: 0.84, z: 1, dim: 0.4 },
];
const spring = { type: "spring", stiffness: 170, damping: 24, mass: 0.9 } as const;
const ease = [0.16, 1, 0.3, 1] as const;
const fade = (d: number, on: boolean) => ({ initial: { opacity: 0, y: 16 }, animate: on ? { opacity: 1, y: 0, transition: { duration: 0.7, ease, delay: d } } : {} });

/** Split hero over the faded photo: the name on the left, a glass "on the rack" card on the right. */
export function Hero() {
  const ready = useReady();
  const [i, setI] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (!ready || hold) return;
    const t = setTimeout(() => setI((n) => (n + 1) % fan.length), 3800);
    return () => clearTimeout(t);
  }, [ready, hold, i]);
  const p = fan[i];

  return (
    <section className="relative mx-auto grid min-h-[100svh] overflow-x-clip w-full max-w-6xl content-center items-center gap-10 px-5 pb-8 pt-20 lg:gap-12 text-center lg:grid-cols-[1.1fr_1fr] lg:text-left">
      <div className="flex flex-col items-center lg:items-start">
      <Title text="THE CULT" className="w-fit whitespace-nowrap text-[clamp(3.25rem,min(13vw,15svh),8rem)] lg:text-[clamp(4.5rem,8.5vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.05em]" />
      <motion.p {...fade(0.35, ready)} className="mt-6 text-body text-ink/75 sm:whitespace-nowrap sm:text-lead">
        Thrifted one of one, posted by the inch. For the few.
      </motion.p>
      <motion.div {...fade(0.5, ready)} className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
        <Link href="/shop" className="press group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-2 pl-6 pr-2 font-semibold text-void hover:bg-white">
          Shop all
          <span aria-hidden className="grid size-9 place-items-center rounded-full bg-void text-ink transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-45">→</span>
        </Link>
        <Link href="/#order" className="press glass whitespace-nowrap rounded-full px-6 py-3.5 font-semibold hover:bg-white/10">How to order</Link>
      </motion.div>

      </div>

      {/* the fan: tap or swipe the side cards forward, tap the front card to open it */}
      <motion.div {...fade(0.65, ready)} className="relative w-full"
        onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
        <div className="relative mx-auto aspect-[4/5] w-[min(13rem,46vw,30svh)] lg:w-[min(15rem,34svh)]">
          {fan.map((s, k) => {
            const seat = seats[(k - i + fan.length) % fan.length];
            const front = seat.z === 3;
            return (
              <motion.button key={s.slug} type="button" aria-label={front ? `View ${s.name}` : `Show ${s.name}`}
                onClick={() => (front ? (location.href = `/product/${s.slug}`) : setI(k))}
                drag={front ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.5}
                onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 60) setI((n) => (n + (info.offset.x < 0 ? 1 : fan.length - 1)) % fan.length); }}
                initial={{ opacity: 0, y: 60, scale: 0.9 }}
                animate={ready ? { opacity: 1, x: seat.x, y: seat.y, rotate: seat.rotate, scale: seat.scale } : {}}
                transition={spring}
                whileHover={front ? { y: -8, rotate: -1.5 } : { scale: seat.scale + 0.04 }}
                whileTap={{ scale: seat.scale - 0.03 }}
                style={{ zIndex: seat.z }}
                className="absolute inset-0 cursor-grab overflow-hidden rounded-[1.5rem] bg-panel p-1.5 shadow-deep ring-1 ring-white/15 active:cursor-grabbing">
                <span className="relative block size-full overflow-hidden rounded-[1.1rem]">
                  <Img src={s.image} alt="" fill priority sizes="220px" className="pointer-events-none object-cover" />
                </span>
                <span aria-hidden className="absolute inset-0 bg-black transition-opacity duration-500" style={{ opacity: seat.dim }} />
              </motion.button>
            );
          })}
        </div>
        <div className="mt-6 flex min-w-0 items-center justify-center gap-3 px-2">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p key={p.slug} className="glass max-w-full truncate whitespace-nowrap rounded-full px-4 py-2 text-small"
              initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0, transition: { duration: 0.25, ease } }} exit={{ opacity: 0, y: -6, transition: { duration: 0.15 } }}>
              <span className="font-semibold">{p.name}</span><span className="text-ash"> · {taka(p.price)}</span>
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
