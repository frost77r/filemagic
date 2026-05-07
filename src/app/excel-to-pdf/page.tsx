import FileUpload from "@/components/FileUpload";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Excel to PDF Converter | FileMagic",
  description: "Convert Excel spreadsheets to PDF format for free.",
};

export default function ExcelToPdfPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">Excel to PDF Converter</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">Convert your Excel spreadsheets to PDF format while preserving formatting.</p>
      </div>
      
      <FileUpload 
        conversionType="excel-to-pdf" 
        acceptedTypes=".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        label="Supported formats: .xls, .xlsx"
      />
    </div>
  );
}
