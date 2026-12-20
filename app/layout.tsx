import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mohamed Bakuly",
  description: "Mohamed Bakuly, Brand & Product Designer in Nairobi (wireframe).",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="text-sm">
        <a href="#main" className="skip-link fixed left-4 top-2 z-30 rounded-lg bg-fg px-3 py-2 text-xs text-canvas">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="mx-auto max-w-[1280px] px-4 md:px-8">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
