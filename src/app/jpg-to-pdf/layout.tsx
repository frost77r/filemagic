import { Metadata } from "next";

export const metadata: Metadata = {
  title: "JPG to PDF Converter - Convert Images to PDF Online | FileMagic",
  description: "Convert your JPG, PNG, and other images to PDF documents for free. High-quality conversion, secure, and works entirely in your browser. No file uploads needed.",
  keywords: ["jpg to pdf", "png to pdf", "image to pdf", "convert images to pdf", "free pdf converter", "online pdf tool"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
