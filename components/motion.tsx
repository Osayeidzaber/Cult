"use client";
import { motion } from "motion/react";
import type { ReactNode } from "react";
import SplitText from "./rb/SplitText";
import SpotlightCard from "./rb/SpotlightCard";

/** Hero title: letters rise out of a mask on load (React Bits SplitText). */
export function Title({ text, className = "" }: { text: string; className?: string }) {
  return (
    <SplitText text={text} tag="h1" splitType="chars" mask trigger="load" delay={35} duration={0.9} ease="expo.out"
      from={{ yPercent: 110 }} to={{ yPercent: 0 }} textAlign="left" className={className} />
  );
}

/** Rises in once when scrolled into view: transform + opacity only, so it stays smooth. */
export function Rise({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.06 }}>
      {children}
    </motion.div>
  );
}

export function Spot({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.12)" className={className}>{children}</SpotlightCard>;
}

/** Endless tag strip; pure CSS, pauses on hover. */
export function Marquee({ items }: { items: string[] }) {
  const row = items.map((t, k) => (
    <span key={k} className="flex shrink-0 items-center gap-6 pr-6"><span>{t}</span><span aria-hidden className="text-ash">✦</span></span>
  ));
  return (
    <div className="marquee overflow-hidden border-y border-white/10 py-4 text-small font-medium uppercase tracking-[0.18em]" aria-label={items.join(", ")}>
      <div className="marquee-track flex w-max" aria-hidden>{row}{row}</div>
    </div>
  );
}
