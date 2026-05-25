import type { Metadata } from "next";
import "@/app/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { I18nProvider } from "@/lib/i18n/context";
import { GoogleAnalytics } from "@next/third-parties/google";

export const metadata: Metadata = {
  metadataBase: new URL("https://filemagic.eu.cc"),
  title: "FileMagic - Free Online PDF, Image & File Tools",
  description: "Free browser-based tools to merge PDFs, compress images, convert files, format JSON, count words, and more. No account required.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "FileMagic - Free Online PDF, Image & File Tools",
    description: "Free browser-based tools to merge PDFs, compress images, convert files, format JSON, count words, and more. No account required.",
    url: "https://filemagic.eu.cc",
    siteName: "FileMagic",
    images: [
      {
        url: "https://filemagic.eu.cc/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "FileMagic - Free Online PDF, Image & File Tools",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FileMagic - Free Online PDF, Image & File Tools",
    description: "Free browser-based tools to merge PDFs, compress images, convert files, format JSON, count words, and more. No account required.",
    images: ["https://filemagic.eu.cc/opengraph-image.png"],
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
