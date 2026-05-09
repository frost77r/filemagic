import { Metadata } from "next";

export const metadata: Metadata = {
  title: "CSV to Excel Converter - Convert CSV to XLSX Online | FileMagic",
  description: "Convert your CSV files to Microsoft Excel (XLSX) format for free. Secure browser-based conversion with no file uploads to servers. Fast and easy to use.",
  keywords: ["csv to excel", "csv to xlsx", "convert csv to excel online", "free csv converter", "browser-based csv converter"],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
