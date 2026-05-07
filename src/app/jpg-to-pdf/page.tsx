import FileUpload from "@/components/FileUpload";

export default function JpgToPdf() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">JPG to PDF</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Convert your JPG, PNG, or WebP images into a professional PDF document. 
          Upload multiple images to combine them into a single PDF.
        </p>
      </div>
      <FileUpload 
        action="jpg-to-pdf" 
        acceptedTypes="image/jpeg,image/png,image/webp" 
        label="Supported: JPG, PNG, WebP (Max 20MB)"
        multiple={true}
      />
    </div>
  );
}
