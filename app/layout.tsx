import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LiquidAuto - Premium Car Marketplace",
  description: "Experience the future of car buying and selling with our liquid glass interface.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen overflow-x-hidden`} style={{ 
        backgroundColor: 'var(--apple-bg-primary)', 
        color: 'var(--apple-text-primary)',
        fontFamily: 'var(--apple-font-text)'
      }}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
