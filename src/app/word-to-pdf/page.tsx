import FileUpload from "@/components/FileUpload";

export default function WordToPdf() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Office to PDF</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Convert Word (.docx), Excel (.xlsx), and PowerPoint (.pptx) documents to high-quality PDF.
          Processed securely on our server using LibreOffice.
        </p>
      </div>
      <FileUpload 
        action="office-to-pdf" 
        acceptedTypes=".doc,.docx,.xls,.xlsx,.ppt,.pptx" 
        label="Supported: DOCX, XLSX, PPTX (Max 20MB)"
      />
    </div>
  );
}
