import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { AnalyticsProvider } from "@/components/analytics-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "AI IDE - Build Software with the Power of AI Agents",
    template: "%s | AI IDE",
  },
  description:
    "The next-generation cloud IDE that combines AI assistance with powerful development tools. Write, debug, and deploy code faster than ever before.",
  keywords: [
    "AI IDE",
    "cloud IDE",
    "AI code editor",
    "AI programming",
    "development tools",
    "code completion",
    "AI agents",
    "collaborative coding",
  ],
  authors: [{ name: "AI IDE Team" }],
  creator: "AI IDE",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "AI IDE - Build Software with the Power of AI Agents",
    description:
      "The next-generation cloud IDE that combines AI assistance with powerful development tools. Write, debug, and deploy code faster than ever before.",
    siteName: "AI IDE",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI IDE - Build Software with the Power of AI Agents",
    description:
      "The next-generation cloud IDE that combines AI assistance with powerful development tools.",
    creator: "@aiide",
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <AnalyticsProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </AnalyticsProvider>
      </body>
    </html>
  );
}
