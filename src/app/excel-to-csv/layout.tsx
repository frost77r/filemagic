import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Excel to CSV Converter - Fast, Secure & Free | FileMagic",
  description: "Convert Excel (XLSX, XLS) files to CSV format online. Fast, secure browser-based processing for supported tasks. No account required.",
  keywords: ["excel to csv", "xlsx to csv", "xls to csv", "convert excel to csv online", "free excel converter"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
