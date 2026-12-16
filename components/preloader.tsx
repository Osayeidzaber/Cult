"use client";
import { useEffect, useRef, useState } from "react";
import { READY } from "./motion";

const CURTAIN_AT = 2600;

/** Pure-CSS timeline from first paint, so it plays the same on every load.
 *  JS only reads where the curtain is to fire READY on time, then unmounts it. */
export function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);
  useEffect(() => {
    const done = () => { window.__cultReady = true; dispatchEvent(new Event(READY)); };
    const curtain = ref.current?.getAnimations?.().find((a) => (a as CSSAnimation).animationName === "cl-curtain");
    if (!curtain || matchMedia("(prefers-reduced-motion: reduce)").matches) { done(); setGone(true); return; }
    const t = setTimeout(done, Math.max(0, CURTAIN_AT - Number(curtain.currentTime ?? 0)));
    curtain.finished.then(() => setGone(true), () => setGone(true));
    return () => clearTimeout(t);
  }, []);
  if (gone) return null;
  return (
    <div ref={ref} aria-hidden className="cl-curtain fixed inset-0 z-[70] grid place-items-center bg-void">
      <div className="cl-lift flex flex-col items-center">
        <div className="overflow-hidden"><p className="cl-word text-[clamp(2.5rem,9vw,5rem)] font-bold tracking-[-0.05em]">enterthe_Cult</p></div>
        <p className="cl-sub mt-2 text-small tracking-[0.3em] text-ash">* FOR THE FEW *</p>
        <div className="mt-8 h-px w-40 overflow-hidden bg-white/10"><div className="cl-bar h-full origin-left bg-ink" /></div>
      </div>
      <style>{`
        .cl-word { animation: cl-up 1000ms cubic-bezier(.16,1,.3,1) 150ms both; }
        .cl-sub  { animation: cl-fade 700ms ease-out 700ms both; }
        .cl-bar  { animation: cl-bar 2000ms cubic-bezier(.65,0,.35,1) 300ms both; }
        .cl-lift { animation: cl-lift 600ms cubic-bezier(.7,0,.84,0) 2400ms both; }
        .cl-curtain { animation: cl-curtain 1000ms cubic-bezier(.76,0,.24,1) ${CURTAIN_AT}ms both; }
        @keyframes cl-up { from { transform: translateY(105%); } to { transform: none; } }
        @keyframes cl-fade { from { opacity: 0; } to { opacity: 1; } }
        @keyframes cl-bar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes cl-lift { to { transform: translateY(-40px); opacity: 0; } }
        @keyframes cl-curtain { to { transform: translateY(-100%); visibility: hidden; } }
        @media (prefers-reduced-motion: reduce) { .cl-curtain { display: none; } }
      `}</style>
    </div>
  );
}
