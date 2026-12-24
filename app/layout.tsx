import type { Metadata } from "next";
import { Libre_Baskerville, Vazirmatn } from "next/font/google";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollState from "@/components/ScrollState";
import { pageMetadata } from "@/metadata";
import { siteConfig } from "@/site.config";
import "./globals.css";

const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic", "latin"],
});

// Serif for the logo tagline.
const baskerville = Libre_Baskerville({
  variable: "--font-baskerville",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...pageMetadata(siteConfig.title, "/"),
  // Keeps every page out of search results. Remove to allow indexing.
  robots: { index: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      id="top"
      lang="fa"
      dir="rtl"
      data-scroll-behavior="smooth"
      // ScrollState adds data attributes before React hydrates.
      suppressHydrationWarning
      className={`${vazirmatn.variable} ${baskerville.variable} antialiased`}
    >
      <body>
        <ScrollState />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
