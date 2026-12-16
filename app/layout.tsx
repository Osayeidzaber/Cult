import type { Metadata } from "next";
import Image from "next/image";
import { Inter_Tight } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { Header, Footer } from "@/components/chrome";
import { Preloader } from "@/components/preloader";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--f-sans" });

export const metadata: Metadata = {
  title: "THE CULT — for the few",
  description: "Jackets, denim and graphic pieces from Bangladesh. For the few.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: { type: "website", siteName: "THE CULT", locale: "en_BD" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#050506" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="bg-void font-sans text-ink antialiased">
        <div className="scene" aria-hidden>
          <Image src="/brand/scene.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <CartProvider>
          <Preloader />
          <Header />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
