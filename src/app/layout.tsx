import "./globals.css";
import { Providers } from "./providers";
import { Inter, EB_Garamond } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ReactNode } from "react";
import { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import GoogleAnalytics from "./components/GoogleAnalytics";

const siteUrl = "https://www.henrynavntoft.dk";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Henry Navntoft | Full Stack Developer in Copenhagen",
  description:
    "Portfolio of Henry Navntoft, a full stack developer in Copenhagen. Work in Shopify, WordPress, React, and Next.js.",
  keywords: [
    "Henry Navntoft",
    "Full Stack Developer",
    "WordPress Developer",
    "Shopify Developer",
    "Web Developer Copenhagen",
    "Danish Web Developer",
    "Custom Web Development",
    "React Developer",
    "Next.js Developer",
    "Small Business Owner",
    "Freelance Developer Denmark",
    "Copenhagen School of Arts and Technology",
    "Web Development Services",
    "E-commerce Development",
    "Website Redesign",
    "SEO Optimization",
  ],
  authors: [{ name: "Henry Navntoft", url: siteUrl }],
  creator: "Henry Navntoft",
  publisher: "Henry Navntoft",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "da_DK",
    url: `${siteUrl}/`,
    siteName: "Henry Navntoft Portfolio",
    title: "Henry Navntoft | Full Stack Developer in Copenhagen",
    description:
      "Portfolio of Henry Navntoft, a full stack developer in Copenhagen. Work in Shopify, WordPress, React, and Next.js.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Henry Navntoft - Full Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Henry Navntoft | Full Stack Developer in Copenhagen",
    description:
      "Portfolio of Henry Navntoft, a full stack developer in Copenhagen. Work in Shopify, WordPress, React, and Next.js.",
    images: ["/og-image.png"],
  },
  category: "Web Development",
};

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const serif = EB_Garamond({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-serif",
});

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#24572B" />
      </head>
      <body className="font-serif">
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
          <Analytics />
          <GoogleAnalytics />
        </Providers>
        <SpeedInsights />
      </body>
    </html>
  );
}
