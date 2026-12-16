"use client";
import Image from "next/image";
import Link from "next/link";
import { bySlug, taka } from "@/lib/products";
import { Title, useReady } from "./motion";
import { ArrowLink } from "./chrome";

const latest = bySlug("leather-bomber-black")!;

/** Minimal: one photo, the name, one line, one action. */
export function Hero() {
  const ready = useReady();
  return (
    <section className="relative isolate flex min-h-svh items-end overflow-hidden">
      <Image src="/brand/scene.jpg" alt="" fill priority sizes="100vw"
        className={`-z-10 object-cover object-[62%_25%] grayscale transition-[transform,opacity] duration-[2400ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${ready ? "scale-100 opacity-70" : "scale-110 opacity-0"}`} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgb(5_5_6/0.35)_0%,rgb(5_5_6/0)_30%,rgb(5_5_6/0.55)_70%,#050506_100%)]" />

      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-end justify-between gap-10 px-5 pb-10 sm:pb-14">
        <div>
          <Title text="The Cult" className="text-display font-bold" />
          <p className={`mt-5 max-w-[30ch] text-ink/70 transition-[opacity,transform] delay-500 duration-700 ease-out ${ready ? "opacity-100" : "translate-y-3 opacity-0"}`}>
            Thrifted one of one. No restocks.
          </p>
          <div className={`mt-8 transition-[opacity,transform] delay-700 duration-700 ease-out ${ready ? "opacity-100" : "translate-y-3 opacity-0"}`}>
            <ArrowLink href="/shop">Shop all</ArrowLink>
          </div>
        </div>

        <Link href={`/product/${latest.slug}`}
          className={`glass press hidden items-center gap-3 rounded-2xl p-2 pr-5 transition-[opacity,transform] delay-1000 duration-700 ease-out md:flex ${ready ? "opacity-100" : "translate-y-3 opacity-0"}`}>
          <span className="relative size-14 overflow-hidden rounded-xl"><Image src={latest.image} alt="" fill sizes="56px" className="object-cover" /></span>
          <span className="text-small leading-tight">
            <span className="block text-ash">Just in</span>
            <span className="block font-medium">{latest.name}</span>
            <span className="block tabular-nums text-ash">{taka(latest.price)}</span>
          </span>
        </Link>
      </div>
    </section>
  );
}
