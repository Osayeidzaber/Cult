"use client";
import { motion } from "motion/react";
import { useEffect, useState, type ReactNode } from "react";
import SplitText from "./rb/SplitText";
import SpotlightCard from "./rb/SpotlightCard";
import ScrollVelocity from "./rb/ScrollVelocity";
import RotatingText from "./rb/RotatingText";
import ShinyText from "./rb/ShinyText";
import MagnetRB from "./rb/Magnet";
import CountUpRB from "./rb/CountUp";
import CurvedLoop from "./rb/CurvedLoop";
import ScrollRevealRB from "./rb/ScrollReveal";
import FlowingMenu from "./rb/FlowingMenu";

/* The preloader fires this once the curtain starts lifting. */
export const READY = "cult:ready";
declare global { interface Window { __cultReady?: boolean } }
export function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.__cultReady) { setReady(true); return; }
    const on = () => setReady(true);
    addEventListener(READY, on);
    return () => removeEventListener(READY, on);
  }, []);
  return ready;
}

/** Hero title: letters rise out of a mask once the loader is gone (React Bits SplitText). */
export function Title({ text, className = "", align = "left" }: { text: string; className?: string; align?: "left" | "center" }) {
  const ready = useReady();
  if (!ready) return <h1 className={`${className} invisible`}>{text}</h1>;
  return (
    <SplitText text={text} tag="h1" splitType="chars" mask trigger="load" delay={40} duration={1} ease="expo.out"
      from={{ yPercent: 115, rotate: 6 }} to={{ yPercent: 0, rotate: 0 }} textAlign={align} className={className} />
  );
}

export function Rotating({ words }: { words: string[] }) {
  const ready = useReady(); // RotatingText uses Math.random, so it must start in the browser
  if (!ready) return <span className="inline-flex rounded-xl bg-ink px-2.5 py-0.5 text-void">{words[0]}</span>;
  return (
    <RotatingText texts={words} effect="slide" rotationInterval={2200} staggerDuration={0.02} staggerFrom="first"
      mainClassName="inline-flex overflow-hidden rounded-xl bg-ink px-2.5 py-0.5 text-void" />
  );
}

export const Shiny = ({ text }: { text: string }) => <ShinyText text={text} color="#8c8c93" shineColor="#ffffff" speed={3} />;

/** Pulls toward the cursor on desktop; off on touch, where it only gets in the way. */
export function Magnet({ children }: { children: ReactNode }) {
  const [touch, setTouch] = useState(true);
  useEffect(() => setTouch(matchMedia("(hover: none)").matches), []);
  return <MagnetRB padding={60} magnetStrength={4} disabled={touch} wrapperClassName="inline-block">{children}</MagnetRB>;
}

export const Count = ({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) => (
  <CountUpRB to={to} decimals={decimals} suffix={suffix} duration={1.6} trigger="view" mode="roll" className="tabular-nums" />
);

/** Rises in once when scrolled into view: transform + opacity only, so it stays smooth. */
export function Rise({ children, i = 0, className }: { children: ReactNode; i?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: (i % 4) * 0.07 }}>
      {children}
    </motion.div>
  );
}

export function Spot({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <SpotlightCard spotlightColor="rgba(255, 255, 255, 0.12)" className={className}>{children}</SpotlightCard>;
}

/** Two tag rows that speed up with your scroll (React Bits ScrollVelocity). */
export function Velocity({ rows }: { rows: string[] }) {
  return (
    <div className="border-y border-white/10 py-6" aria-label={rows.join(", ")}>
      <div aria-hidden>
        <ScrollVelocity texts={rows} velocity={60} numCopies={4} pauseOnHover outlineAlternate fadeEdges
          className="px-4 text-[clamp(2.25rem,7vw,5.5rem)] font-bold uppercase tracking-[-0.03em]" scrollerClassName="scroller" />
      </div>
    </div>
  );
}

/** A curved, scroll-aware text band (React Bits CurvedLoop). */
export function Curve({ text }: { text: string }) {
  return (
    <div aria-label={text} className="flex h-36 select-none items-center overflow-hidden sm:h-48">
      <CurvedLoop marqueeText={text} speed={1.2} curveAmount={120} interactive pauseOnHover fontSize={72} fontWeight={800} color="#f2f2f0" className="uppercase" />
    </div>
  );
}

/** Words light up as you scroll past them (React Bits ScrollReveal). */
export function Reveal({ children }: { children: string }) {
  return <ScrollRevealRB baseOpacity={0.12} baseRotation={2} splitBy="words" effect="fade" mode="scrub">{children}</ScrollRevealRB>;
}

/** Category list that floods with a marquee of photos on hover (React Bits FlowingMenu). */
export function Racks({ items }: { items: { text: string; link: string; image: string }[] }) {
  return <div className="h-[28rem] sm:h-[32rem]"><FlowingMenu items={items} textColor="#f2f2f0" bgColor="transparent" marqueeBgColor="#f2f2f0" marqueeTextColor="#050506" borderColor="rgba(255,255,255,0.12)" /></div>;
}

/** Section heading: words rise out of a mask as it scrolls into view. */
export function Heading({ text }: { text: string }) {
  return (
    <SplitText text={text} tag="span" splitType="words" mask trigger="view" delay={60} duration={0.9} ease="expo.out"
      from={{ yPercent: 110 }} to={{ yPercent: 0 }} textAlign="left" className="!inline-block" />
  );
}
