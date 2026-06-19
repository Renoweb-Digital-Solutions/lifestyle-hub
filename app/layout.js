import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata = {
  title: "Lifestyle Research Hub — Culture, Health & Habit Data",
  description:
    "Rigorous lifestyle research and cultural data across nutrition, biohacking, sleep science, digital wellness, sustainable fashion, nomadic living, and experiential travel.",
  keywords: [
    "lifestyle research",
    "wellness data",
    "nutrition science",
    "biohacking protocols",
    "sleep optimization",
    "digital wellness",
    "sustainable fashion",
    "experiential travel",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} antialiased`}
      data-scroll-behavior="smooth"
    >
      <body className="grain min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
