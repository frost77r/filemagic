"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { Trash2, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, RotateCw } from "lucide-react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";

export default function PdfRemovePages() {
  const [pagesToRemove, setPagesToRemove] = useState<string>("");

  const parsePageRange = (input: string, maxPages: number): Set<number> => {
    const pages = new Set<number>();
    const parts = input.split(",").map((p) => p.trim());
    
    parts.forEach((part) => {
      if (part.includes("-")) {
        const [start, end] = part.split("-").map((p) => parseInt(p.trim()));
        if (!isNaN(start) && !isNaN(end)) {
          for (let i = Math.min(start, end); i <= Math.max(start, end); i++) {
            if (i > 0 && i <= maxPages) pages.add(i);
          }
        }
      } else {
        const page = parseInt(part);
        if (!isNaN(page) && page > 0 && page <= maxPages) {
          pages.add(page);
        }
      }
    });
    
    return pages;
  };

  const handleProcess = async (files: File[]) => {
    if (!pagesToRemove) {
      throw new Error("Please specify which pages to remove (e.g., 1, 3, 5-7).");
    }

    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const totalPages = pdfDoc.getPageCount();
    
    const toRemove = parsePageRange(pagesToRemove, totalPages);
    
    if (toRemove.size === 0) {
      throw new Error("Invalid page range or pages exceed document length.");
    }
    
    if (toRemove.size >= totalPages) {
      throw new Error("You cannot remove all pages from a PDF.");
    }

    const newPdf = await PDFDocument.create();
    const indicesToKeep = [];
    for (let i = 0; i < totalPages; i++) {
      if (!toRemove.has(i + 1)) {
        indicesToKeep.push(i);
      }
    }
    
    const copiedPages = await newPdf.copyPages(pdfDoc, indicesToKeep);
    copiedPages.forEach((page) => newPdf.addPage(page));
    
    const pdfBytes = await newPdf.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: `edited_${file.name}` };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
          Remove PDF Pages
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Quickly delete unwanted pages from your PDF document. 
          Simply specify the page numbers and let FileMagic do the rest.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-8">
        <label htmlFor="pages" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Pages to remove (e.g., 1, 3, 5-7)
        </label>
        <input
          type="text"
          id="pages"
          value={pagesToRemove}
          onChange={(e) => setPagesToRemove(e.target.value)}
          placeholder="e.g. 1, 3, 5-10"
          className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:ring-2 focus:ring-red-500 outline-none transition-all"
        />
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes="application/pdf" 
          label="Select one PDF file (Max 20MB)"
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Why Use a PDF Page Remover?</h2>
        <p>
          In the modern digital workspace, PDF documents are the standard for sharing information. However, we often find ourselves with documents that contain more information than necessary. Perhaps you have a 50-page report but only need to share a specific 5-page summary. Or maybe a scanned document includes blank pages or sensitive information that shouldn&apos;t be there. This is where our <strong>PDF Page Remover</strong> tool becomes an essential part of your digital toolkit.
        </p>
        <p>
          FileMagic&apos;s page removal tool allows you to surgically delete specific pages from any PDF file. Unlike complex desktop software that requires expensive subscriptions and steep learning curves, our tool is designed for speed and simplicity. By removing unnecessary pages, you not only make your documents more concise but also reduce their file size, making them easier to email and store.
        </p>
        <p>
          Our tool is particularly useful for professionals who handle large volumes of documents, students who need to organize study materials, and anyone who values their privacy. Since everything happens in your browser, you never have to worry about your sensitive documents sitting on a third-party server.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">How to Remove Pages from PDF</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Specify Pages:</strong> In the input box above, type the page numbers you want to delete. You can use commas for individual pages (1, 3, 5) and hyphens for ranges (7-10).</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload PDF:</strong> Drag and drop your PDF file into the designated area or click to select a file from your computer.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Process and Download:</strong> Click &quot;Process Now.&quot; Our tool will create a new PDF excluding the pages you selected. Download the result instantly.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Features of Our PDF Page Remover</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <CheckCircle2 className="w-5 h-5" /> <span>Flexible Selection</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Remove single pages, multiple non-consecutive pages, or entire ranges with a single command.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Zap className="w-5 h-5" /> <span>Instant Results</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Powered by the latest web technologies, our tool processes your files in seconds, right in your browser.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <ShieldCheck className="w-5 h-5" /> <span>Ultimate Privacy</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Files are processed locally. Your data never leaves your device, ensuring maximum security for sensitive info.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Trash2 className="w-5 h-5" /> <span>Permanent Deletion</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Once pages are removed, they are completely gone from the new file. No hidden data or recovery possible.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy and Security Note</h3>
        <p>
          At FileMagic, we prioritize your document security above all else. Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. This means that even the most confidential documents can be edited with total peace of mind. We do not store, copy, or analyze your files. For more information on our commitment to your data, please review our <Link href="/file-security" className="text-red-600 hover:underline">File Security</Link> section. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">When Should You Remove PDF Pages?</h3>
        <p>
          There are countless scenarios where deleting pages from a PDF is necessary. Here are some of the most common reasons our users love this tool:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Cleaning Scanned Docs:</strong> Remove blank pages that often occur during double-sided scanning.</li>
          <li><strong>Splitting Presentations:</strong> If you only need a few slides from a massive presentation, delete the rest.</li>
          <li><strong>Sensitive Data Removal:</strong> Remove pages containing private financial data or personal info before sharing a report.</li>
          <li><strong>Creating Summaries:</strong> Turn a long ebook or whitepaper into a concise summary by keeping only the vital chapters.</li>
          <li><strong>Reducing File Size:</strong> Every page adds to the weight of a file. Deleting unnecessary pages helps stay within email attachment limits.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-red-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a limit to how many pages I can remove?</h4>
            <p className="text-gray-600 dark:text-gray-400">No, you can remove as many pages as you like. However, a PDF must contain at least one page, so you cannot delete the entire document.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will the remaining pages lose quality?</h4>
            <p className="text-gray-600 dark:text-gray-400">Absolutely not. Our tool uses professional-grade libraries to restructure the PDF without re-compressing the content. Your images and text will stay crystal clear.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">How do I specify a range of pages?</h4>
            <p className="text-gray-600 dark:text-gray-400">Simply use a hyphen. For example, typing &quot;10-20&quot; will remove all pages from page 10 through page 20 inclusive.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I remove pages from a password-protected PDF?</h4>
            <p className="text-gray-600 dark:text-gray-400">Currently, our tool only works on unprotected files. You must remove the password before attempting to delete pages.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Does this work on smartphones?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes! FileMagic is fully optimized for mobile browsers. You can easily edit your PDFs on iPhone, Android, or any tablet.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore Related PDF Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">Merge PDF</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <Scissors className="w-6 h-6 text-blue-500" />
            <span className="font-medium">Split PDF</span>
          </Link>
          <Link href="/pdf-rotate" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <RotateCw className="w-6 h-6 text-green-500" />
            <span className="font-medium">Rotate PDF</span>
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. Created by frost. All rights reserved.
        </div>
      </div>
    </div>
  );
}
