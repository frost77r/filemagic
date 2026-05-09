"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { RotateCw, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Trash2 } from "lucide-react";
import Link from "next/link";
import { PDFDocument, degrees } from "pdf-lib";

export default function PdfRotate() {
  const [rotation, setRotation] = useState<number>(90);

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const pages = pdfDoc.getPages();
    
    pages.forEach((page) => {
      const currentRotation = page.getRotation().angle;
      page.setRotation(degrees(currentRotation + rotation));
    });
    
    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: `rotated_${file.name}` };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
          Rotate PDF Pages
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Fix the orientation of your PDF documents in seconds. 
          Rotate all pages clockwise by 90, 180, or 270 degrees.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-8 text-center">
        <p className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-4">
          Select Rotation Angle
        </p>
        <div className="flex justify-center gap-4">
          {[90, 180, 270].map((deg) => (
            <button
              key={deg}
              onClick={() => setRotation(deg)}
              className={`px-6 py-3 rounded-xl font-bold transition-all ${
                rotation === deg 
                ? "bg-green-600 text-white shadow-lg shadow-green-500/30 scale-105" 
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200"
              }`}
            >
              {deg}°
            </button>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes="application/pdf" 
          label="Select one PDF file to rotate (Max 20MB)"
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Why Rotate PDF Files?</h2>
        <p>
          Have you ever scanned a stack of documents only to find that half of them are upside down or sideways? It&apos;s a common frustration in the digital age. Manually re-scanning is a waste of time, and complex PDF editors can be expensive and cumbersome. Our <strong>Online PDF Rotator</strong> is the perfect solution for fixing document orientation quickly and easily, right in your web browser.
        </p>
        <p>
          Correcting the orientation of your PDFs is not just about aesthetics; it&apos;s about readability and professionalism. Whether you&apos;re submitting a business proposal, a legal document, or an academic assignment, a document with sideways pages looks unprofessional and is difficult for the recipient to read. By using FileMagic&apos;s rotation tool, you ensure that your files are presented exactly as they should be.
        </p>
        <p>
          Our tool is designed to handle PDF files of various sizes and complexities. It uses high-performance libraries to modify the internal metadata of the PDF, ensuring that the rotation is permanent and recognized by all PDF viewers, including Adobe Acrobat, Chrome, and mobile previewers.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">How to Use the PDF Rotator</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Choose Rotation:</strong> Select the angle you want to rotate your pages by: 90 degrees (clockwise), 180 degrees (upside down), or 270 degrees (counter-clockwise).</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload PDF:</strong> Click the upload area or drag your file into the box. Our tool will start preparing the rotation process immediately.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Download Result:</strong> Once processed, click the download button to save your perfectly oriented PDF document.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Features of Our Rotation Tool</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <CheckCircle2 className="w-5 h-5" /> <span>Perfect Alignment</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Our tool ensures that your pages are rotated precisely, maintaining the original aspect ratio and layout without any distortion.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Zap className="w-5 h-5" /> <span>Blazing Fast</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Processing happens locally in your browser, meaning there&apos;s no waiting for file uploads or server-side queues.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <ShieldCheck className="w-5 h-5" /> <span>Total Privacy</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your documents never leave your computer. We believe in the power of client-side processing for ultimate data security.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <RotateCw className="w-5 h-5" /> <span>Universal Support</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">The rotated files are standard PDFs compatible with all devices, including tablets, smartphones, and any operating system.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy and Security Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. This is a core feature of FileMagic. Most online converters upload your file to their cloud, process it, and then let you download it. We do it differently. By performing the rotation logic directly in your browser using JavaScript, we ensure your data stays where it belongs—with you. No one at FileMagic or any third party can see your documents.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">Common Scenarios for Rotating PDFs</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Fixing Scanned Contracts:</strong> Ensure that all pages of a legal document are upright and readable for digital signing.</li>
          <li><strong>Correcting Landscape Photos:</strong> If you&apos;ve converted photos to PDF and they came out in the wrong orientation, fix them instantly.</li>
          <li><strong>Viewing Mobile Scans:</strong> Mobile scanning apps sometimes struggle with orientation. Use our tool to fix those sideways scans.</li>
          <li><strong>Preparing Presentations:</strong> Ensure all pages of your PDF presentation are oriented correctly for screen sharing.</li>
          <li><strong>Merging Documents:</strong> If you are merging two PDFs with different orientations, rotate one of them first to make them consistent.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-green-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I rotate just one page?</h4>
            <p className="text-gray-600 dark:text-gray-400">Currently, our tool rotates all pages in the document for consistency. For selective page rotation, you can use our Split tool to isolate the page, rotate it, and then use the Merge tool to put it back.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Does rotating a PDF reduce its quality?</h4>
            <p className="text-gray-600 dark:text-gray-400">No. Rotating is a metadata change. The actual images and text within the PDF are not re-encoded, so there is absolutely zero quality loss.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a file size limit?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes, to ensure smooth performance in the browser, we limit files to 20MB. This covers the vast majority of standard documents and reports.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">How long are my files kept?</h4>
            <p className="text-gray-600 dark:text-gray-400">They aren&apos;t! Since processing happens on your device, we never even receive your file. Once you close the tab, the data is gone from your browser&apos;s memory.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will this work with encrypted PDFs?</h4>
            <p className="text-gray-600 dark:text-gray-400">No, you must remove any password protection from your PDF before you can rotate the pages using our tool.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore Related PDF Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">Merge PDF</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <Scissors className="w-6 h-6 text-blue-500" />
            <span className="font-medium">Split PDF</span>
          </Link>
          <Link href="/pdf-remove-pages" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <Trash2 className="w-6 h-6 text-red-500" />
            <span className="font-medium">Remove Pages</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
