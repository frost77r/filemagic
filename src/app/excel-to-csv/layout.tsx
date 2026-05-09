import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Excel to CSV Converter - Fast, Secure & Free | FileMagic",
  description: "Convert Excel (XLSX, XLS) files to CSV format online. Fast, secure, and 100% browser-based processing. No file uploads to servers, ensuring your data privacy.",
  keywords: ["excel to csv", "xlsx to csv", "xls to csv", "convert excel to csv online", "free excel converter"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
