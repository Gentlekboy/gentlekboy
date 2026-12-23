import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Spotlight from "@/components/Spotlight";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://gentlekboy.vercel.app";
const oneLiner =
  "Software engineer crafting calm, dependable products, from resilient backends to interfaces that feel effortless.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kufre Udoh, Software Engineer",
  description: oneLiner,
  openGraph: {
    title: "Kufre Udoh, Software Engineer",
    description: oneLiner,
    url: siteUrl,
    siteName: "Kufre Udoh",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kufre Udoh, Software Engineer",
    description: oneLiner,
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
      className={`${inter.variable} antialiased`}
    >
      <body className="bg-bg">
        <a
          href="#content"
          className="absolute left-0 top-0 z-50 block -translate-x-full rounded bg-accent px-4 py-3 text-sm font-bold uppercase tracking-widest text-bg focus-visible:translate-x-0"
        >
          Skip to content
        </a>
        <Spotlight />
        <div className="relative z-10 mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
          {children}
        </div>
        <Analytics />
      </body>
    </html>
  );
}
