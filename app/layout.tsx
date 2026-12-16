import type { Metadata } from "next";
import { Inter_Tight, Cormorant_Garamond } from "next/font/google";
import { CartProvider } from "@/components/cart";
import { Header, Footer } from "@/components/chrome";
import { Preloader } from "@/components/preloader";
import "./globals.css";

const sans = Inter_Tight({ subsets: ["latin"], variable: "--f-sans" });
const serif = Cormorant_Garamond({ subsets: ["latin"], weight: ["300", "400"], style: ["normal", "italic"], variable: "--f-serif" });

export const metadata: Metadata = {
  title: "THE CULT — for the few",
  description: "Jackets, denim and graphic pieces from Bangladesh. For the few.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: { type: "website", siteName: "THE CULT", locale: "en_BD" },
  twitter: { card: "summary_large_image" },
};

export const viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="bg-void font-sans text-ink antialiased">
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
