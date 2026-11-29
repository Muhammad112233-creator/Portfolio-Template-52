import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { CustomCursor, PageLoader, ScrollDriver, SiteNav } from "@/components/SiteChrome";

const sans = localFont({
  src: "../public/fonts/dm-sans-latin.woff2",
  variable: "--font-sans",
  weight: "400 700",
  display: "swap",
});

const serif = localFont({
  src: "../public/fonts/instrument-serif-regular.woff2",
  variable: "--font-serif",
  weight: "400",
  display: "swap",
});

const serifItalic = localFont({
  src: "../public/fonts/instrument-serif-italic.woff2",
  variable: "--font-serif-italic",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mira Vale — Independent Art Director",
    template: "%s — Mira Vale",
  },
  description:
    "A considered portfolio of art direction, visual identity and image-making for people building things with care.",
  applicationName: "Mira Vale",
  openGraph: {
    title: "Mira Vale — Independent Art Director",
    description: "Art direction / Visual identity / Image",
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${serifItalic.variable}`}>
      <body>
        <div className="ambient-grain" aria-hidden="true" />
        <SiteNav />
        <ScrollDriver />
        {children}
        <CustomCursor />
        <PageLoader />
      </body>
    </html>
  );
}
