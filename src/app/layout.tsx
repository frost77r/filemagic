import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://filemagic.eu.cc"),
  title: "FileMagic | Fast & Secure File Converter",
  description: "Convert PDF, Word, Excel and Images online for free. Professional tools for merging, splitting, and converting documents with high privacy.",
  keywords: ["PDF converter", "DOCX to HTML", "Merge PDF", "Split PDF", "JPG to PDF", "Image Compressor", "Excel to CSV", "Online PDF tools", "Free file converter"],
  authors: [{ name: "frost" }],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "FileMagic | Fast & Secure File Converter",
    description: "Professional PDF and document tools. Fast, secure, and free online file conversion.",
    url: "https://filemagic.eu.cc",
    siteName: "FileMagic",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FileMagic | Fast & Secure File Converter",
    description: "Professional PDF and document tools. Fast, secure, and free online file conversion.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900`}>
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
