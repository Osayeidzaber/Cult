import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "THE CULT — for the few";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  const photo = await readFile(join(process.cwd(), "public/products/c7.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", padding: 64, gap: 56, background: "#050506", color: "#f2f2f0" }}>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 34 }}>enterthe_Cult</div>
          <div style={{ fontSize: 120, lineHeight: 0.95, marginTop: 56, fontWeight: 700, letterSpacing: -5 }}>The Cult</div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#8c8c93" }}>For the few · Bangladesh</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} width={440} height={500} style={{ objectFit: "cover", borderRadius: 32 }} alt="" />
      </div>
    ),
    size,
  );
}
