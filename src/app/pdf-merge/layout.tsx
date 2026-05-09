import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Merge PDF Documents - Combine PDF Files Online | FileMagic",
  description: "Combine multiple PDF files into a single document for free. Secure browser-based merging with no file uploads to servers. Fast, easy, and professional.",
  keywords: ["merge pdf", "combine pdf", "join pdf", "pdf joiner", "free pdf tools", "online pdf merger"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
