import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Word Counter - Real-time Statistics & Reading Time | FileMagic",
  description: "Count words, characters, sentences, and paragraphs in real-time. Calculate estimated reading time for your text. Free, secure, and private online word counter.",
  keywords: ["word counter", "character counter", "text statistics", "reading time calculator", "online word count", "free writing tool"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
