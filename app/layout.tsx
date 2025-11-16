import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Veerendra Kumar (Veeru) ? Portfolio",
  description: "Data Analyst & AI Automation Developer ? Portfolio",
  metadataBase: new URL("https://agentic-d7f86891.vercel.app"),
  openGraph: {
    title: "Veerendra Kumar (Veeru) ? Portfolio",
    description: "Data Analyst & AI Automation Developer ? Portfolio",
    url: "https://agentic-d7f86891.vercel.app",
    siteName: "Veeru Portfolio",
    images: [
      { url: "/og-image.png", width: 1200, height: 630, alt: "Veeru Portfolio" }
    ],
    locale: "en_US",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Veerendra Kumar (Veeru) ? Portfolio",
    description: "Data Analyst & AI Automation Developer ? Portfolio",
    images: ["/og-image.png"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[var(--bg)] text-[var(--text)]`}>{children}</body>
    </html>
  );
}
