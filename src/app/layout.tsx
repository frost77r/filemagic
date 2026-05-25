import type { Metadata } from "next";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { I18nProvider } from "@/lib/i18n/context";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  metadataBase: new URL("https://filemagic.eu.cc"),
  title: "FileMagic | Free Browser-Based File Tools",
  description: "Free browser-based tools for PDF, image, document, data, JSON, and text tasks. Process common files directly in your browser with no account required.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "FileMagic | Free Browser-Based File Tools",
    description: "Free browser-based tools for PDF, image, document, data, JSON, and text tasks. Process common files directly in your browser with no account required.",
    url: "https://filemagic.eu.cc",
    siteName: "FileMagic",
    type: "website",
  },
};

export default function RootLayout({
  children,
  
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 overflow-x-hidden">
        <I18nProvider>
          <Navbar />
          <main className="flex-grow">{children}</main>
          <Footer />
        </I18nProvider>
        <GoogleAnalytics gaId="G-VQCKLC6S19" />
      </body>
    </html>
  );
}
