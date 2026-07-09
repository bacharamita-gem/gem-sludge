import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import MouseTracker from "@/components/MouseTracker";
import Navbar from "@/components/Navbar";
import DownloadBrochure from "@/components/DownloadBrochure";
import WhatsAppWidget from "@/components/WhatsAppWidget";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GEM DRYTECH SYSTEM",
  description: "Engineered Drying Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} h-full antialiased`}
      style={{ fontFamily: 'var(--font-playfair-display), serif', backgroundColor: '#FFFFFF' }}
    >
      <body className="min-h-full flex flex-col font-sans">
        <MouseTracker />
        <Navbar/>
        <DownloadBrochure />
        <WhatsAppWidget />
        {children}
      </body>
    </html>
  );
}


