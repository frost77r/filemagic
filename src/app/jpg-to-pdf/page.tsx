"use client";

import FileUpload from "@/components/FileUpload";
import { Image as ImageIcon, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors } from "lucide-react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";

export default function JpgToPdf() {
  const handleProcess = async (files: File[]) => {
    const pdfDoc = await PDFDocument.create();
    
    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      let image;
      if (file.type === "image/jpeg" || file.type === "image/jpg") {
        image = await pdfDoc.embedJpg(arrayBuffer);
      } else if (file.type === "image/png") {
        image = await pdfDoc.embedPng(arrayBuffer);
      } else {
        // For other formats like WebP, a better approach would use Canvas to convert to JPG/PNG first.
        // For this MVP, we'll limit to JPG/PNG or try to embed if compatible.
        throw new Error(`Unsupported image format: ${file.type}. Please use JPG or PNG.`);
      }
      
      const page = pdfDoc.addPage([image.width, image.height]);
      page.drawImage(image, {
        x: 0,
        y: 0,
        width: image.width,
        height: image.height,
      });
    }
    
    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: "images_to_pdf.pdf" };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
          JPG to PDF Converter
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Transform your images into professional PDF documents in seconds. 
          Support for JPG and PNG formats.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes="image/jpeg,image/png" 
          label="Supported: JPG, PNG (Max 10MB)"
          multiple={true}
          maxSizeMB={10}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Why Convert JPG to PDF?</h2>
        <p>
          Converting your images into a PDF document is one of the most effective ways to share, archive, and present your visual content. While images are great for viewing, PDFs offer a level of universality and professionalism that raw image files often lack. Whether you are a student, a creative professional, or someone managing personal documents, our JPG to PDF tool is designed to make this transition as smooth as possible.
        </p>
        <p>
          At FileMagic, we understand that quality and ease of use are paramount. Our converter doesn&apos;t just &quot;wrap&quot; an image in a PDF; it optimizes the layout to ensure your images are presented clearly and consistently across all devices and platforms.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">How to Use the JPG to PDF Tool</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload your images:</strong> Click the upload box above or drag and drop your JPG or PNG files. You can select multiple images at once.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Wait for processing:</strong> Our &quot;magic&quot; engine will automatically arrange your images into a clean PDF structure.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Download your PDF:</strong> Once the conversion is complete, click the download button to save your new PDF document to your device.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Key Features of FileMagic JPG to PDF</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600">
              <CheckCircle2 className="w-5 h-5" /> <span>Batch Conversion</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Upload and convert multiple images into a single PDF document in one go. Perfect for creating photo albums or document sets.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600">
              <Zap className="w-5 h-5" /> <span>High Quality Results</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Our algorithm maintains the original resolution and color profile of your images, ensuring zero quality loss during the process.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600">
              <ShieldCheck className="w-5 h-5" /> <span>Safe and Secure</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">All transfers are encrypted. We respect your privacy and never share your data with third parties.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600">
              <ImageIcon className="w-5 h-5" /> <span>Multi-Format Support</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Whether it&apos;s a photograph in JPG format, a screenshot in PNG, we handle them all with ease.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy and Security Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. We do not peek at your content, and we do not store any of your files. For more details, please visit our <Link href="/file-security" className="text-purple-600 hover:underline">File Security</Link> page. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">Common Use Cases</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Creating Digital Portfolios:</strong> Combine your best design work into a single, shareable PDF file.</li>
          <li><strong>Submitting Assignments:</strong> Convert photos of handwritten notes or printed documents for online submission.</li>
          <li><strong>Archiving Receipts:</strong> Keep your financial records organized by converting scanned receipts into PDF format.</li>
          <li><strong>Sharing Photo Sets:</strong> Send a collection of images as a single document instead of multiple individual attachments.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-purple-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I convert PNG files as well?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes! Our converter supports JPG and PNG formats. You can even mix and match different formats in a single upload.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a limit to how many images I can upload?</h4>
            <p className="text-gray-600 dark:text-gray-400">You can upload multiple images at once, as long as the total combined size is under 10MB. This ensures fast processing for all our users.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will the image quality decrease?</h4>
            <p className="text-gray-600 dark:text-gray-400">No, we prioritize maintaining the highest possible quality. Your images will look just as good in the PDF as they did in their original format.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Do I need an account to use this?</h4>
            <p className="text-gray-600 dark:text-gray-400">No registration or account is required. Simply upload your files and download your converted PDF instantly.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">How do I rearrange the images?</h4>
            <p className="text-gray-600 dark:text-gray-400">Images are currently processed in the order they are uploaded. For best results, select them in the order you want them to appear in the PDF.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">Merge PDF</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors">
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
