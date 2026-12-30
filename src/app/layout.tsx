import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
  adjustFontFallback: true,
});

const description =
  "Senior Full-Stack & AI Engineer in Berlin. 8+ years building products used by millions, across web, mobile, and AI.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.simmybajaj.dev"),
  title: "Simmy Bajaj · Senior Full-Stack & AI Engineer",
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Simmy Bajaj · Senior Full-Stack & AI Engineer",
    description,
    url: "https://www.simmybajaj.dev",
    siteName: "Simmy Bajaj",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Simmy Bajaj · Senior Full-Stack & AI Engineer",
    description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${syne.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#07070c] font-sans text-slate-100">
        {children}
      </body>
    </html>
  );
}
