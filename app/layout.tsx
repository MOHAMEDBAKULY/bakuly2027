import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Dock } from "@/components/dock";
import { SiteFooter } from "@/components/site-footer";
import { ViewProvider } from "@/components/view-state";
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
        <ViewProvider>
          <a href="#main" className="skip-link no-print fixed left-4 top-2 z-30 rounded-lg bg-fg px-3 py-2 text-xs text-canvas">
            Skip to content
          </a>
          <main id="main" className="mx-auto max-w-[1280px] px-4 md:px-8">
            {children}
          </main>
          <SiteFooter />
          <Dock />
        </ViewProvider>
      </body>
    </html>
  );
}
