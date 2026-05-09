import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Split PDF - Extract Pages from PDF Online | FileMagic",
  description: "Extract the first page or split your PDF documents for free. Fast, secure, and works entirely in your browser. No file uploads to our servers.",
  keywords: ["split pdf", "extract pdf pages", "pdf splitter", "free pdf tools", "online pdf splitter"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
