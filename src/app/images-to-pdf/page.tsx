"use client";

import FileUpload from "@/components/FileUpload";
import { ImageIcon, CheckCircle2, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, FileText } from "lucide-react";
import Link from "next/link";
import { PDFDocument } from "pdf-lib";

export default function ImagesToPdf() {
  const handleProcess = async (files: File[]) => {
    const pdfDoc = await PDFDocument.create();
    
    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      let image;
      try {
        if (file.type === "image/jpeg" || file.type === "image/jpg") {
          image = await pdfDoc.embedJpg(arrayBuffer);
        } else if (file.type === "image/png") {
          image = await pdfDoc.embedPng(arrayBuffer);
        } else {
          // Attempt to embed as JPG if type is unknown but it might be compatible
          image = await pdfDoc.embedJpg(arrayBuffer);
        }
        
        const page = pdfDoc.addPage([image.width, image.height]);
        page.drawImage(image, {
          x: 0,
          y: 0,
          width: image.width,
          height: image.height,
        });
      } catch (err) {
        console.error(`Error processing ${file.name}:`, err);
        // Continue to next image instead of failing everything
      }
    }
    
    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([new Uint8Array(pdfBytes)], { type: "application/pdf" });
    return { blob, fileName: "merged_images.pdf" };
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          Images to PDF Converter
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Combine multiple JPG and PNG images into a single, high-quality PDF. 
          Perfect for portfolios, document scans, and photo albums.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes="image/jpeg,image/png" 
          label="Select multiple images (Max 20MB total)"
          multiple={true}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Master Your Visual Content with Images to PDF</h2>
        <p>
          In today&apos;s digital-first world, the ability to organize and share visual information efficiently is more important than ever. Whether you&apos;re a student compiling research photos, a photographer sharing a proof sheet, or a professional organizing scanned receipts, our <strong>Images to PDF Converter</strong> is designed to simplify your workflow.
        </p>
        <p>
          Why choose PDF for your images? While formats like JPG and PNG are excellent for individual viewing, they can be difficult to manage when you have dozens of files. A single PDF document provides a cohesive, professional package that is easy to email, print, and view on any device without worrying about image viewers or file order.
        </p>
        <p>
          FileMagic&apos;s converter is built with a focus on quality and security. We use advanced libraries to ensure that your images are embedded into the PDF with their original resolution and color profiles intact. Best of all, the entire process happens right in your browser, keeping your personal data completely private.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">How to Convert Multiple Images to PDF</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload Files:</strong> Click the upload box or drag and drop your JPG and PNG files. You can select many images at once to merge them into a single document.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Automatic Merging:</strong> Our tool will process each image, creating a new page for each one in the resulting PDF file.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Instant Download:</strong> Once the &quot;magic&quot; is done, click the download button to receive your professionally formatted PDF.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Features of Our Image Converter</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <CheckCircle2 className="w-5 h-5" /> <span>Lossless Quality</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">We embed your images directly into the PDF structure, ensuring that every pixel of your original photo is preserved.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <Zap className="w-5 h-5" /> <span>High-Speed Merge</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">No server wait times. Our client-side engine handles large image sets in seconds, using your browser&apos;s native power.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <ShieldCheck className="w-5 h-5" /> <span>Privacy First</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Files are processed locally in your browser. Your images are never uploaded to any server, guaranteeing 100% privacy.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <ImageIcon className="w-5 h-5" /> <span>Multi-Format Support</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Mix and match JPG, JPEG, and PNG files in a single session. Our tool handles different formats and sizes seamlessly.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy and Security Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. This is a critical distinction from other &quot;online&quot; converters. When you use FileMagic, your images remain on your device. We use the <code>pdf-lib</code> library to generate the PDF locally. This means your private photos, sensitive document scans, and personal records never touch the internet, providing the highest level of security possible.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">When to Use Images to PDF</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Digital Document Submission:</strong> Many government and academic portals only accept PDF. Convert your photo scans easily.</li>
          <li><strong>Creating Photo E-books:</strong> Combine your travel photography or family photos into a beautiful, shareable document.</li>
          <li><strong>Business Portfolios:</strong> Send a single PDF containing all your design work or project screenshots to potential clients.</li>
          <li><strong>Expense Reporting:</strong> Take photos of your receipts and merge them into one PDF for your accounting department.</li>
          <li><strong>Educational Material:</strong> Students can combine photos of textbook pages or handwritten notes into a single study guide.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-blue-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">How many images can I merge?</h4>
            <p className="text-gray-600 dark:text-gray-400">You can upload as many images as you need, as long as the total size is under 20MB. This typically allows for dozens of high-quality photos in one PDF.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I reorder the images?</h4>
            <p className="text-gray-600 dark:text-gray-400">Images are added to the PDF in the order they are selected and uploaded. For a specific sequence, we recommend naming your files alphabetically or numerically before uploading.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will my PDF have large file sizes?</h4>
            <p className="text-gray-600 dark:text-gray-400">Since we maintain high quality, the PDF size will be roughly the sum of your image sizes. If you need a smaller PDF, consider using our Image Compressor first.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Does this tool work offline?</h4>
            <p className="text-gray-600 dark:text-gray-400">Once the page is loaded, the conversion logic runs entirely on your device. You could even disconnect from the internet and it would still work!</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Are there any watermarks?</h4>
            <p className="text-gray-600 dark:text-gray-400">No. FileMagic is 100% free and we never add watermarks or branding to your documents. Your files are yours to keep.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">Merge PDF</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Scissors className="w-6 h-6 text-red-500" />
            <span className="font-medium">Split PDF</span>
          </Link>
          <Link href="/image-compressor" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Zap className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">Image Compressor</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
