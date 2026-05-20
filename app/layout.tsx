import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Long Beach Turnover Crew — Rental Turnover Coordination",
  description:
    "Professional rental turnover coordination in Long Beach, CA. Junk removal and deep cleaning with photo documentation. Get a non-binding estimate and photo quote today.",
  keywords: "rental turnover Long Beach, junk removal Long Beach, move out cleaning Long Beach, property management turnover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full font-sans antialiased bg-white text-gray-900">
        {children}
      </body>
    </html>
  );
}
