import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DealSense — AI Sales Meeting Intelligence",
  description:
    "DealSense sits in your sales meetings, detects objections in real-time, scores deals live, and auto-generates follow-up emails.",
  keywords: ["sales intelligence", "AI sales", "deal scoring", "objection handling", "sales meeting"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="bg-black text-white antialiased">{children}</body>
    </html>
  );
}
