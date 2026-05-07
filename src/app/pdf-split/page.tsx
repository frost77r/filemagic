import FileUpload from "@/components/FileUpload";

export default function PdfSplit() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Split PDF</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Extract pages from your PDF document. Currently extracts the first page as a demonstration.
        </p>
      </div>
      <FileUpload 
        action="pdf-split" 
        acceptedTypes="application/pdf" 
        label="Select a PDF file (Max 20MB)"
      />
    </div>
  );
}
