import FileUpload from "@/components/FileUpload";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "PDF to Word Converter | FileMagic",
  description: "Convert PDF to editable Word document for free.",
};

export default function PdfToWordPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">PDF to Word Converter</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">Convert your PDF files to editable Word documents instantly.</p>
      </div>
      
      <FileUpload 
        conversionType="pdf-to-word" 
        acceptedTypes="application/pdf"
        label="Supported format: .pdf"
      />
    </div>
  );
}
