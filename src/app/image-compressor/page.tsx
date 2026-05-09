"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { ImageIcon, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Download, CheckCircle2, Info } from "lucide-react";
import Link from "next/link";
import imageCompression from "browser-image-compression";

export default function ImageCompressor() {
  const [compressionInfo, setCompressionInfo] = useState<{ original: string; compressed: string; ratio: string } | null>(null);

  const formatSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const options = {
      maxSizeMB: 1,
      maxWidthOrHeight: 1920,
      useWebWorker: true,
    };

    try {
      const compressedFile = await imageCompression(file, options);
      const ratio = (((file.size - compressedFile.size) / file.size) * 100).toFixed(1);
      
      setCompressionInfo({
        original: formatSize(file.size),
        compressed: formatSize(compressedFile.size),
        ratio: ratio + "%",
      });

      return {
        blob: compressedFile,
        fileName: `compressed_${file.name}`,
      };
    } catch (error) {
      console.error("Compression error:", error);
      throw new Error("Failed to compress image. Please try another file.");
    }
  };

  const successMessage = compressionInfo 
    ? `Successfully compressed! Original: ${compressionInfo.original} → Compressed: ${compressionInfo.compressed} (Reduced by ${compressionInfo.ratio})`
    : "Your image has been compressed locally and is ready.";

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-orange-600 to-orange-400 bg-clip-text text-transparent">
          Online Image Compressor
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Reduce the file size of your JPG, PNG, and WebP images without losing quality. 
          Fast, secure, and works entirely in your browser.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes="image/jpeg,image/png,image/webp" 
          label="Supported: JPG, PNG, WEBP (Max 20MB)"
          multiple={false}
          maxSizeMB={20}
          successMessage={successMessage}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Why Use an Image Compressor?</h2>
        <p>
          In the modern digital landscape, image file size plays a critical role in user experience, website performance, and storage efficiency. Large, high-resolution images can significantly slow down page load times, consume excessive mobile data, and eat up valuable cloud storage space. Our online image compressor is designed to solve these problems by utilizing advanced compression algorithms that reduce file size while maintaining excellent visual fidelity.
        </p>
        <p>
          Whether you are a web developer looking to optimize your site&apos;s Core Web Vitals, a social media enthusiast wanting to upload photos faster, or a professional needing to send large batches of images via email, compression is an essential step in your workflow. FileMagic provides a seamless, "magic" experience that handles the technical complexity behind the scenes, giving you the best possible balance between size and quality.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-orange-600">How to Compress Images Locally</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Select your image:</strong> Click the upload area or drag and drop a JPG, PNG, or WebP file. We support files up to 20MB.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Automatic processing:</strong> Our tool uses the <code>browser-image-compression</code> engine to analyze and shrink your file immediately in your browser.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Review and Download:</strong> We show you exactly how much space you saved. Click the download button to save the optimized file.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Core Features of FileMagic Compressor</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600">
              <Zap className="w-5 h-5" /> <span>Lossy & Lossless Balance</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Our tool intelligently balances reduction and quality, ensuring that the human eye can rarely tell the difference while the file size drops dramatically.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600">
              <ShieldCheck className="w-5 h-5" /> <span>100% Client-Side</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Unlike other tools, your images are never uploaded to a server. All processing happens right in your browser using JavaScript.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600">
              <Info className="w-5 h-5" /> <span>Broad Format Support</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">We support the most popular web formats including JPEG, PNG, and the modern WebP format for maximum compatibility.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-orange-600">
              <Download className="w-5 h-5" /> <span>Instant Download</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">No waiting in queues. Once the progress bar finishes, your file is ready for immediate download and use.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy and Data Security</h3>
        <p>
          <strong>Privacy note:</strong> Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. This means your sensitive photos, private screenshots, and confidential documents never leave your device. We believe that privacy is a right, not a luxury, and our "Privacy-First" architecture ensures that FileMagic is the safest place to process your media. This tool is operated by <strong>frost</strong>, committed to open and secure web utilities.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">Optimizing for the Web</h3>
        <p>
          Why does image size matter so much? Research shows that a one-second delay in page load time can lead to a 7% reduction in conversions. By compressing your images, you:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Boost SEO:</strong> Search engines like Google favor faster websites in their rankings.</li>
          <li><strong>Improve Mobile Experience:</strong> Users on limited data plans or slow connections will appreciate your optimized content.</li>
          <li><strong>Save Bandwidth Costs:</strong> If you host your own website, smaller images mean lower data transfer fees.</li>
          <li><strong>Faster Backups:</strong> Smaller files are quicker to sync to cloud services like Google Drive or Dropbox.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-orange-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will my image look blurry after compression?</h4>
            <p className="text-gray-600 dark:text-gray-400">In most cases, no. Our tool uses smart algorithms to remove unnecessary data while keeping the visual details intact. Unless you choose extreme compression settings, the difference is virtually invisible.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">What is the best format for the web?</h4>
            <p className="text-gray-600 dark:text-gray-400">WebP is currently the most efficient format, offering better compression than JPG or PNG. However, JPG is still the standard for photographs, and PNG is best for images with transparency or text.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a limit to how many images I can compress?</h4>
            <p className="text-gray-600 dark:text-gray-400">There are no daily limits on FileMagic! You can compress as many images as you need, one at a time, for free.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Does this tool work on mobile devices?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes, our image compressor is fully responsive and works perfectly on smartphones and tablets, allowing you to optimize photos directly from your mobile gallery.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Related Tools You Might Need</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-orange-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">JPG to PDF</span>
          </Link>
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-orange-400 transition-colors">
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
