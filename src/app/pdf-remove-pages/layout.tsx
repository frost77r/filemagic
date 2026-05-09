import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Remove PDF Pages Online - Delete Pages from PDF for Free | FileMagic",
  description: "Easily remove unwanted pages from your PDF documents online. Our tool works entirely in your browser, ensuring your files stay private and secure. No installation required.",
  keywords: ["remove pdf pages", "delete pages from pdf", "pdf page remover", "edit pdf online", "free pdf tools"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
