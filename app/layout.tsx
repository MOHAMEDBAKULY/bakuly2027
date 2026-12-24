import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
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

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-jetbrains",
});

const siteTitle = "Mohamed Bakuly";
const siteDescription = "Mohamed Bakuly — Brand & Product Designer in Nairobi.";

export const metadata: Metadata = {
  metadataBase: new URL("https://bakuly2027.vercel.app"),
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Mohamed Bakuly — Brand & Product Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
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
