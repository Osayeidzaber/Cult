import type { Metadata } from "next";
import { Shop } from "@/components/shop";

export const instant = false;
export const metadata: Metadata = { title: "Shop all — THE CULT" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  return (
    <section className="mx-auto max-w-6xl px-5 pt-32">
      <h1 className="text-display font-bold">Shop</h1>
      <div className="mt-10">
        {/* key remounts the grid when the header menu switches category */}
        <Shop key={c ?? "All"} initial={c} />
      </div>
    </section>
  );
}
