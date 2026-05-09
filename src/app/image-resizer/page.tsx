"use client";

import { useState, useEffect } from "react";
import FileUpload from "@/components/FileUpload";
import { Maximize, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Download, Scan, Layout as LayoutIcon, Info, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default function ImageResizer() {
  const [width, setWidth] = useState<number>(1080);
  const [height, setHeight] = useState<number>(1080);
  const [lockAspectRatio, setLockAspectRatio] = useState<boolean>(true);
  const [originalAspect, setOriginalAspect] = useState<number>(1);
  const [resizingInfo, setResizingInfo] = useState<string>("");

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    return new Promise<{ blob: Blob; fileName: string }>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            reject(new Error("Failed to get canvas context"));
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob((blob) => {
            if (blob) {
              setResizingInfo(`Resized from ${img.width}x${img.height} to ${width}x${height}`);
              resolve({
                blob,
                fileName: `resized_${file.name}`,
              });
            } else {
              reject(new Error("Failed to create blob"));
            }
          }, file.type);
        };
        img.onerror = () => reject(new Error("Failed to load image"));
        img.src = e.target?.result as string;
      };
      reader.onerror = () => reject(new Error("Failed to read file"));
      reader.readAsDataURL(file);
    });
  };

  const handleWidthChange = (val: number) => {
    setWidth(val);
    if (lockAspectRatio) {
      setHeight(Math.round(val / originalAspect));
    }
  };

  const handleHeightChange = (val: number) => {
    setHeight(val);
    if (lockAspectRatio) {
      setWidth(Math.round(val * originalAspect));
    }
  };

  const handleFileSelect = (files: File[]) => {
    if (files.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          setWidth(img.width);
          setHeight(img.height);
          setOriginalAspect(img.width / img.height);
        };
        img.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent">
          Professional Image Resizer
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Change the dimensions of your images with precision. 
          Perfect for social media, web design, and print.
        </p>
      </div>

      <div className="max-w-2xl mx-auto mb-8 bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Width (px)</label>
            <input 
              type="number" 
              value={width} 
              onChange={(e) => handleWidthChange(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Height (px)</label>
            <input 
              type="number" 
              value={height} 
              onChange={(e) => handleHeightChange(parseInt(e.target.value) || 0)}
              className="w-full px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 focus:ring-2 focus:ring-purple-500 outline-none transition-all"
            />
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <input 
            type="checkbox" 
            id="aspectRatio" 
            checked={lockAspectRatio} 
            onChange={(e) => setLockAspectRatio(e.target.checked)}
            className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500"
          />
          <label htmlFor="aspectRatio" className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1 cursor-pointer">
            <Scan className="w-4 h-4" /> Keep aspect ratio
          </label>
        </div>
        <p className="text-xs text-gray-400 mt-4 italic">
          Tip: Upload an image first to auto-detect its size, or manually enter dimensions.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          onFileSelect={handleFileSelect}
          acceptedTypes="image/jpeg,image/png,image/webp" 
          label="Supported: JPG, PNG, WEBP (Max 20MB)"
          multiple={false}
          maxSizeMB={20}
          successMessage={resizingInfo}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Mastering Image Dimensions</h2>
        <p>
          In the world of digital content, one size definitely does not fit all. Different platforms have specific requirements for image dimensions: an Instagram post needs a different aspect ratio than a LinkedIn banner, and a website hero image requires a much larger resolution than a thumbnail. Our Professional Image Resizer is built to give you total control over your visual assets, allowing you to scale your images up or down with pixel-perfect accuracy.
        </p>
        <p>
          Resizing images isn't just about changing numbers; it's about maintaining clarity and ensuring your content looks professional wherever it is displayed. FileMagic uses the browser's native Canvas API to perform high-quality interpolation, ensuring that your resized images remain crisp and clear.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-purple-600">Step-by-Step Guide to Resizing</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Set your target dimensions:</strong> Enter the desired width and height in the control panel above. Use the "Keep aspect ratio" toggle to prevent stretching.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload your photo:</strong> Drag and drop your file into the magic box. We support JPG, PNG, and WebP formats.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900/30 text-purple-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Instant Processing:</strong> Click "Process Now". Your browser will redraw the image at the new size instantly.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Why FileMagic Resizer is Different</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600">
              <Maximize className="w-5 h-5" /> <span>Pixel Precision</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Input exact pixel values for width and height to meet any requirement, from tiny icons to massive wallpapers.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600">
              <Scan className="w-5 h-5" /> <span>Aspect Ratio Lock</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Avoid "squashed" or "stretched" images by locking the proportions. Change one dimension and the other follows automatically.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600">
              <ShieldCheck className="w-5 h-5" /> <span>Privacy Protected</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your images never touch our servers. Resizing is performed entirely in your browser's memory.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-purple-600">
              <LayoutIcon className="w-5 h-5" /> <span>Canvas Technology</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">We use the modern HTML5 Canvas API for high-speed, high-quality image manipulation without extra plugins.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">The Importance of Correct Sizing</h3>
        <p>
          Using the wrong image size can have several negative impacts:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Layout Breaking:</strong> Images that are too large can break the CSS layout of your website or email template.</li>
          <li><strong>Slow Loading:</strong> A 4000px image being displayed as a 400px thumbnail wastes 99% of its file size and slows down the user's browser.</li>
          <li><strong>Platform Rejection:</strong> Many social media platforms and job application portals will reject files that don't meet their minimum or maximum resolution requirements.</li>
          <li><strong>Visual Artifacts:</strong> Letting a browser resize an image on-the-fly often results in jagged edges; pre-resizing ensures a smoother look.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4 flex items-center gap-2">
          <Info className="w-7 h-7 text-purple-600" />
          Privacy and Security
        </h3>
        <p>
          <strong>Privacy note:</strong> Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. By performing all operations on your own machine, we eliminate the risk of data breaches or unauthorized access to your images. This "Zero-Server" approach is the gold standard for modern web privacy. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-purple-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I enlarge a small image?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes, you can increase the dimensions, but please be aware that enlarging an image beyond its original size may result in pixelation or blurriness, as the browser has to "guess" the extra pixels.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">What is the "Aspect Ratio"?</h4>
            <p className="text-gray-600 dark:text-gray-400">Aspect ratio is the relationship between the width and height of an image. For example, a square image has a 1:1 ratio. Keeping this locked ensures your image doesn't look distorted.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Does resizing also compress the file?</h4>
            <p className="text-gray-600 dark:text-gray-400">Usually, yes. By reducing the number of pixels in an image, you are also reducing the amount of data it needs to store, leading to a smaller file size. For even more reduction, use our <Link href="/image-compressor" className="text-purple-600 hover:underline">Image Compressor</Link>.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Are there any file type restrictions?</h4>
            <p className="text-gray-600 dark:text-gray-400">We support all standard web formats: JPEG, PNG, and WebP. Transparent PNGs will maintain their transparency after resizing.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/image-compressor" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors">
            <Zap className="w-6 h-6 text-orange-500" />
            <span className="font-medium">Image Compressor</span>
          </Link>
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-purple-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">JPG to PDF</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. Created by frost. All rights reserved.
        </div>
      </div>
    </div>
  );
}
