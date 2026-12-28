import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const description =
  "8+ years of experience building high-performance web, mobile, and AI-powered products across HealthTech, FinTech, Mobility, and B2B SaaS. Specializing in React, Next.js, React Native, TypeScript, Node/NestJS, Python, and AI integration.";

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
