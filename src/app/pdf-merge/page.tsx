"use client";

import FileUpload from "@/components/FileUpload";
import { FileStack, CheckCircle2, ShieldCheck, Zap, HelpCircle, ImageIcon, Scissors } from "lucide-react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";

export default function PdfMerge() {
  const handleProcess = async (files: File[]) => {
    const mergedPdf = await PDFDocument.create();
    
    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }
    
    const pdfBytes = await mergedPdf.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: "merged.pdf" };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
          Merge PDF Documents
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Combine your PDF files into one professional document in seconds. 
          The easiest way to organize and share your PDFs.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes="application/pdf" 
          label="Select multiple PDF files (Max 20MB total)"
          multiple={true}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Why Merge PDF Files?</h2>
        <p>
          Managing multiple PDF documents can quickly become a headache, especially when you need to share a cohesive set of information with colleagues, clients, or professors. Merging your PDFs into a single, well-organized file is the perfect solution for better document management and professional presentation.
        </p>
        <p>
          FileMagic&apos;s Merge PDF tool is built to handle this task with zero complexity. Whether you are combining monthly reports, academic papers, or personal records, our tool ensures that your documents are joined seamlessly while maintaining the original quality and formatting of each individual page.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">How to Combine PDF Files</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload your PDFs:</strong> Drag and drop multiple PDF files into the upload area above, or click to select them from your device.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Automatic Ordering:</strong> Files are currently merged in the order they are uploaded. Ensure you select them in your desired sequence.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Merge and Download:</strong> Our engine combines the files and provides you with a single download link for your new, merged PDF.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Features of FileMagic PDF Merge</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600">
              <CheckCircle2 className="w-5 h-5" /> <span>Perfect Integrity</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Every page, image, and font from your original files is preserved exactly as it was. No formatting loss, guaranteed.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600">
              <Zap className="w-5 h-5" /> <span>Swift Processing</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Our back-end is optimized for speed. Even merging large documents takes only a few moments of your time.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600">
              <ShieldCheck className="w-5 h-5" /> <span>Secure File Handling</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">We use SSL encryption for all transfers and automatically purge your files from our servers after processing.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600">
              <FileStack className="w-5 h-5" /> <span>No Limitations</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Merge as many files as you need, provided the total combined size is within our 20MB free limit.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy and Security Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. We do not keep copies of your documents. We do not share your data with any third parties. For more information, please visit our <Link href="/file-security" className="text-orange-600 hover:underline">File Security</Link> page. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">Common Use Cases</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Job Applications:</strong> Combine your cover letter, resume, and portfolio into a single professional PDF.</li>
          <li><strong>Legal Documents:</strong> Merge multiple contracts or legal notices into one organized file for easy reference.</li>
          <li><strong>Academic Research:</strong> Join several research papers or study materials into a single comprehensive document.</li>
          <li><strong>Monthly Reporting:</strong> Combine individual department reports into a single company-wide presentation.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-orange-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I merge encrypted PDF files?</h4>
            <p className="text-gray-600 dark:text-gray-400">Currently, our tool only supports unencrypted PDF files. If your file is password-protected, you will need to remove the protection before merging.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">How many files can I merge at once?</h4>
            <p className="text-gray-600 dark:text-gray-400">You can merge multiple files in a single session. The only limit is the total combined file size of 20MB.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will the page orientation be preserved?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes, our merge engine respects the original page size and orientation (portrait or landscape) of every individual file.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there any quality loss?</h4>
            <p className="text-gray-600 dark:text-gray-400">None at all. Merging is a structural process that does not involve re-compressing your images or text, ensuring 100% original quality.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I use this tool on my mobile phone?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes! FileMagic is designed to be fully responsive and works perfectly on smartphones, tablets, and desktops.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-orange-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">JPG to PDF</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-orange-400 transition-colors">
            <Scissors className="w-6 h-6 text-red-500" />
            <span className="font-medium">Split PDF</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. Created by frost. All rights reserved.
        </div>
      </div>
    </div>
  );
}
