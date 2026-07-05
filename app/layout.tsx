import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import Script from "next/script";
import "./globals.css";

const display = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "700"],
});
const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});
const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://simplyalgo.vercel.app/"),
  title: {
    default: "Simply Algo — See how it works",
    template: "%s — Simply Algo",
  },
  description:
    "Free technical visualizers for developers: cron schedules, bitwise operations, Big-O growth, and regex, rendered instead of just explained.",
  openGraph: {
    title: "Simply Algo — See how it works",
    description:
      "Free technical visualizers for developers: cron, bitwise, Big-O, and regex.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  
  const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  const gaId = process.env.NEXT_PUBLIC_GA_ID;

  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} antialiased min-h-screen flex flex-col`}
      >
        {adsenseClient && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        {gaId && (
          <>
            <Script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        )}
        <header className="border-b-2 border-ink px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-baseline gap-2">
            <span className="font-display font-bold text-xl tracking-tight">
              Simply Algo
            </span>
            <span className="schematic-label text-slate hidden sm:inline">
              rev. 01
            </span>
          </Link>
          <nav className="flex gap-5 font-mono text-sm">
            <Link href="/cron" className="hover:text-cron transition-colors">
              cron
            </Link>
            <Link
              href="/bitwise"
              className="hover:text-bitwise transition-colors"
            >
              bitwise
            </Link>
            <Link href="/big-o" className="hover:text-bigo transition-colors">
              big-o
            </Link>
            <Link
              href="/regex"
              className="hover:text-regex transition-colors"
            >
              regex
            </Link>
          </nav>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="border-t-2 border-ink px-6 py-8 mt-16">
          <div className="max-w-5xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-sm text-slate font-mono">
            <p>Simply Algo — built for developers, in the open.</p>
            <p>no tracking beyond what ads require. no accounts.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
