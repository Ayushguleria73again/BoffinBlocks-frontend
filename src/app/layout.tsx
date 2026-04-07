import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { Suspense } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#075466",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://boffinblocks.com"),
  title: {
    default: "BoffinBlocks | High-Fidelity Digital Architecture",
    template: "%s | BoffinBlocks",
  },
  description: "Specialized service-based solutions in software development, design, and digital strategy. Architecting the future with precision.",
  keywords: ["Software Development", "Digital Strategy", "UI/UX Design", "Business Architecture", "BoffinBlocks"],
  authors: [{ name: "BoffinBlocks Team" }],
  creator: "BoffinBlocks",
  publisher: "BoffinBlocks",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://boffinblocks.com",
    siteName: "BoffinBlocks",
    title: "BoffinBlocks | High-Fidelity Digital Architecture",
    description: "Architecting the future with precision. High-fidelity software design and development.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "BoffinBlocks Digital Architecture",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BoffinBlocks | Digital Architecture",
    description: "Architecting the future with precision. High-fidelity software design and development.",
    images: ["/og-image.png"],
    creator: "@boffinblocks",
  },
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
  icons: {
    icon: "/icon.svg",
    shortcut: "/favicon.svg",
    apple: "/icon.svg",
  },
  manifest: "/site.webmanifest",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <JsonLd />
      </head>
      <body suppressHydrationWarning className="min-h-screen flex flex-col pt-16 selection:bg-primary selection:text-primary-foreground">
        <Suspense fallback={<div className="h-16 w-full" />}>
          <Navbar />
        </Suspense>
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
