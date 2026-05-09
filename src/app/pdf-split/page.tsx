"use client";

import FileUpload from "@/components/FileUpload";
import { Scissors, CheckCircle2, ShieldCheck, Zap, HelpCircle, ImageIcon, FileStack } from "lucide-react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";

export default function PdfSplit() {
  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    
    // Extract first page as MVP for this tool
    const newPdf = await PDFDocument.create();
    const [firstPage] = await newPdf.copyPages(pdfDoc, [0]);
    newPdf.addPage(firstPage);
    
    const pdfBytes = await newPdf.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: `first_page_${file.name}` };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
          Extract First Page from PDF
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          The fastest way to get the cover or the first page of your PDF document. 
          Clean, simple, and completely free.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes="application/pdf" 
          label="Select a PDF file (Max 20MB)"
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Why Extract the First Page?</h2>
        <p>
          There are many situations where you only need the beginning of a document. Perhaps you want to create a thumbnail for a library of files, share the cover page of a report, or simply isolate the table of contents from a large ebook. Our &quot;Extract First Page&quot; tool is specifically designed for these quick tasks, providing you with a high-quality single-page PDF in just a few clicks.
        </p>
        <p>
          While full PDF splitting tools can be complex and require you to select page ranges, FileMagic offers a specialized utility that does exactly what you need with zero overhead. It is the perfect tool for users who value speed and efficiency in their document workflows.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">How to Extract the Cover Page</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload your PDF:</strong> Drag and drop your PDF file into the upload box above. We support files up to 20MB.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Automatic Extraction:</strong> Our system immediately identifies the first page of your document and prepares it for download.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Download New PDF:</strong> Click the download button to save your extracted page. The original file remains untouched.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Features of our Extraction Tool</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <CheckCircle2 className="w-5 h-5" /> <span>Precision Extraction</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">We extract the page exactly as it is, preserving all text, images, and formatting from the original PDF.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Zap className="w-5 h-5" /> <span>Instant Results</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">There is no waiting in queues or complex configuration. The process is almost instantaneous for most files.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <ShieldCheck className="w-5 h-5" /> <span>Secured Processing</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your files are transferred over SSL and are processed locally in your browser to ensure maximum privacy.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Scissors className="w-5 h-5" /> <span>Clean Output</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">The resulting file is a clean, single-page PDF document that is lightweight and easy to share.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy and Security Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. We do not store, copy, or share your documents with anyone. You can read more about our commitment to your data on our <Link href="/file-security" className="text-red-600 hover:underline">File Security</Link> page. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">Common Use Cases</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Creating Document Previews:</strong> Extract the first page of multiple PDFs to create a visual index of your library.</li>
          <li><strong>Sharing Covers:</strong> Send only the cover of a report or ebook to entice readers without sharing the full content.</li>
          <li><strong>Identifying Files:</strong> Quickly get the title page of a large document to help you organize your local storage.</li>
          <li><strong>Social Media Sharing:</strong> Extract the most important page of a document for easier sharing on visual platforms.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-red-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I extract pages other than the first one?</h4>
            <p className="text-gray-600 dark:text-gray-400">Currently, our tool is optimized for extracting only the first page. We are working on adding more flexible splitting options in the future!</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will the extracted page have a watermark?</h4>
            <p className="text-gray-600 dark:text-gray-400">No, FileMagic does not add any watermarks to your documents. The extracted page will look exactly like it does in the original file.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a file size limit?</h4>
            <p className="text-gray-600 dark:text-gray-400">We support PDF files up to 20MB. This ensures that we can provide a fast and reliable service for all our users.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is this tool free to use?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes, our extraction tool is 100% free. We are supported by non-intrusive advertisements on the site.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Do I need to install any software?</h4>
            <p className="text-gray-600 dark:text-gray-400">No, everything happens in your web browser. No installation is required on your device.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">JPG to PDF</span>
          </Link>
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">Merge PDF</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. Created by frost. All rights reserved.
        </div>
      </div>
    </div>
  );
}
