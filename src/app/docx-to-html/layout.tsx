import { Metadata } from "next";

export const metadata: Metadata = {
  title: "DOCX to HTML Converter - Word to Web Content for Free | FileMagic",
  description: "Convert your Microsoft Word DOCX files to clean HTML code online. Perfect for web developers and content creators. 100% private and secure browser-based processing.",
  keywords: ["docx to html", "word to html", "convert word to web page", "clean html from docx", "online word converter"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
