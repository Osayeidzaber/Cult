import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Image from "next/image";
import { CartProvider } from "@/components/cart";
import { Header, Footer } from "@/components/chrome";
import { Preloader } from "@/components/preloader";
import "./globals.css";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: "THE CULT — for the few",
  description: "Jackets, denim and graphic pieces from Bangladesh. For the few.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: { type: "website", siteName: "THE CULT", locale: "en_BD" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#09090b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans text-ink antialiased">
        <CartProvider>
          <div className="scene" aria-hidden><Image src="/brand/scene.jpg" alt="" fill priority sizes="100vw" /></div>
          <Preloader />
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
