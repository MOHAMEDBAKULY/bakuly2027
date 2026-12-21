import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Dock } from "@/components/dock";
import { OfflineBanner } from "@/components/offline-banner";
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
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="text-sm">
        <ViewProvider>
          <a
            href="#main"
            className="skip-link no-print fixed top-[max(0.5rem,env(safe-area-inset-top))] left-[max(1rem,env(safe-area-inset-left))] z-30 rounded-lg bg-fg px-3 py-2 text-xs text-canvas"
          >
            Skip to content
          </a>
          <OfflineBanner />
          <main id="main" className="mx-auto max-w-[1280px]">
            {children}
          </main>
          <SiteFooter />
          <Dock />
        </ViewProvider>
      </body>
    </html>
  );
}
