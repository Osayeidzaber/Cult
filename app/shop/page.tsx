import type { Metadata } from "next";
import { Shop } from "@/components/shop";

export const instant = false;
export const metadata: Metadata = { title: "Shop all — THE CULT" };

export default async function ShopPage({ searchParams }: { searchParams: Promise<{ c?: string }> }) {
  const { c } = await searchParams;
  return (
    <section className="mx-auto max-w-6xl px-5 pt-28 md:pt-32">
      <div>
        {/* key remounts the grid when the header menu switches category */}
        <Shop key={c ?? "All"} initial={c} />
      </div>
    </section>
  );
}
