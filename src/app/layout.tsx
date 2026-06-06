import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

import { artistData } from "@/data/artist";

export const metadata: Metadata = {
  title: {
    template: `%s | ${artistData.name}`,
    default: `${artistData.name} - ${artistData.title}`,
  },
  description: artistData.biography,
  keywords: ["digital artist", "creative director", "cinematic visuals", artistData.name],
  openGraph: {
    title: `${artistData.name} - ${artistData.title}`,
    description: artistData.shortBio,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${artistData.name} - ${artistData.title}`,
    description: artistData.shortBio,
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
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
