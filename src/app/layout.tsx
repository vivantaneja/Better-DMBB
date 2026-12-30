import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site-url";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = "Dublin Men's Basketball Board (Unofficial)";
const description =
  "Unofficial fan-run site for Dublin Men's Basketball Board fixtures, results, competitions and updates. Not affiliated with the DMBB.";
const images = [{
  url: "/dublin-basketball.png",
  width: 1200,
  height: 630,
  alt: "Dublin men's basketball fixtures, results and standings. Unofficial fan site.",
}];

export const viewport: Viewport = { themeColor: "#041f4b" };

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: "website",
    siteName: "Dublin Basketball (Unofficial)",
    locale: "en_IE",
    title,
    description,
    images,
  },
  twitter: { card: "summary_large_image", title, description, images },
  icons: {
    icon: "/favicon.png",
    apple: "/dmbb-logo.png",
    shortcut: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-svh flex flex-col bg-background text-foreground"
      >
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:p-3 focus:font-semibold focus:text-brand-navy">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="min-w-0 flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
