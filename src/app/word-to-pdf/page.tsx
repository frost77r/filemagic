import FileUpload from "@/components/FileUpload";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Word to PDF Converter | FileMagic",
  description: "Convert Word document to PDF format for free.",
};

export default function WordToPdfPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">Word to PDF Converter</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">Make your Word documents easy to share by converting them to PDF.</p>
      </div>
      
      <FileUpload 
        conversionType="word-to-pdf" 
        acceptedTypes=".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        label="Supported formats: .doc, .docx"
      />
    </div>
  );
}
