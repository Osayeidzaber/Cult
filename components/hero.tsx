"use client";
import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useReady } from "./motion";

const slow = [0.25, 1, 0.5, 1] as const;
const fade = (d: number, ready: boolean) => ({
  initial: { opacity: 0, y: 14 },
  animate: ready ? { opacity: 1, y: 0, transition: { duration: 1.6, ease: slow, delay: d } } : {},
});

/** Boutique entrance: one dim photograph, a thin serif name, a single quiet link. */
export function Hero() {
  const ready = useReady();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 120]);
  const dim = useTransform(scrollY, [0, 600], [1, 0.35]);

  return (
    <section className="relative isolate flex h-svh min-h-[36rem] flex-col overflow-hidden">
      <motion.div style={{ y, opacity: dim }} className="absolute inset-0 -z-10"
        initial={{ scale: 1.08 }} animate={ready ? { scale: 1, transition: { duration: 3.2, ease: slow } } : {}}>
        <Image src="/brand/scene.jpg" alt="" fill priority sizes="100vw" className="object-cover object-[62%_28%] opacity-45 grayscale" />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_40%,transparent_0%,rgb(0_0_0/0.55)_60%,#000_100%)]" />

      <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
        <motion.p {...fade(0.2, ready)} className="label">Est. Dhaka · One of one</motion.p>
        <motion.h1 {...fade(0.45, ready)} className="mt-8 text-[clamp(4rem,13vw,11rem)] leading-[0.9]">
          The <em className="italic">Cult</em>
        </motion.h1>
        <motion.p {...fade(0.8, ready)} className="mt-8 max-w-[34ch] text-ink/65">
          Rare pieces, found by hand. Each exists once, then belongs to someone.
        </motion.p>
        <motion.div {...fade(1.1, ready)} className="mt-12">
          <Link href="/shop" className="group relative inline-block pb-2 text-[0.8125rem] uppercase tracking-[0.28em] text-ink">
            Enter the collection
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left bg-ink/40" />
            <span aria-hidden className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-x-100" />
          </Link>
        </motion.div>
      </div>

      <motion.div {...fade(1.5, ready)} className="label flex justify-between px-6 pb-8 sm:px-10">
        <span>Drop 04</span>
        <span className="hidden sm:inline">Scroll</span>
        <span>Outerwear</span>
      </motion.div>
    </section>
  );
}
