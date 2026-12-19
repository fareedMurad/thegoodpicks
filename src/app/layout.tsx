import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.thegoodpicks.com";

export const viewport: Viewport = {
  themeColor: "#16a34a",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "TheGoodPicks — Discover Deals, Earn Rewards & Save More",
    template: "%s | TheGoodPicks",
  },
  description:
    "Discover the best US deals and genuine discounts across electronics, home, fashion, beauty, sports, and more. Earn cashback rewards on eligible purchases at TheGoodPicks.",
  keywords: [
    "deals", "discounts", "cashback", "rewards", "shopping deals",
    "best prices", "US deals", "electronics deals", "thegoodpicks",
  ],
  authors: [{ name: "TheGoodPicks", url: SITE_URL }],
  creator: "TheGoodPicks",
  publisher: "TheGoodPicks",
  icons: {
    icon: [
      { url: "/favicon.ico",       sizes: "any" },
      { url: "/favicon.svg",       type: "image/svg+xml" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "mask-icon", url: "/favicon.svg", color: "#16a34a" }],
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "TheGoodPicks",
    locale: "en_US",
    title: "TheGoodPicks — Discover Deals, Earn Rewards & Save More",
    description: "Browse thousands of genuine product deals across top US retailers. Earn cashback rewards on eligible purchases.",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "TheGoodPicks" }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@thegoodpicks",
    title: "TheGoodPicks — Discover Deals, Earn Rewards & Save More",
    description: "Browse genuine product deals and earn cashback rewards.",
    images: ["/og-image.png"],
  },
  manifest: "/manifest.webmanifest",
  other: {
    "msapplication-TileColor": "#16a34a",
    "msapplication-TileImage": "/mstile-150x150.png",
    "msapplication-config": "/browserconfig.xml",
    "monetag": "3097225d0704f890011a5ed98c7fd1f6",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col bg-gray-50 font-sans antialiased">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {/* Monetag ad tag */}
        <script dangerouslySetInnerHTML={{ __html: `(function(s){s.dataset.zone='12523879',s.src='https://nap5k.com/tag.min.js'})([document.documentElement, document.body].filter(Boolean).pop().appendChild(document.createElement('script')))` }} />
      </body>
    </html>
  );
}
