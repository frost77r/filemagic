import FileUpload from "@/components/FileUpload";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "JPG to PDF Converter | FileMagic",
  description: "Convert JPG and JPEG images to PDF format for free.",
};

export default function JpgToPdfPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-4">JPG to PDF Converter</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">Combine multiple JPG images into a single PDF file easily.</p>
      </div>
      
      <FileUpload 
        conversionType="jpg-to-pdf" 
        acceptedTypes="image/jpeg,image/jpg,image/png"
        label="Supported formats: .jpg, .jpeg, .png"
      />
    </div>
  );
}
