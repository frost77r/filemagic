"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { FileText, ShieldCheck, Zap, HelpCircle, FileStack, Scissors, Download, Code, Globe, Info, AlertTriangle } from "lucide-react";
import Link from "next/link";
import mammoth from "mammoth";

export default function DocxToHtml() {
  const [htmlContent, setHtmlContent] = useState<string>("");

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    
    try {
      const result = await mammoth.convertToHtml({ arrayBuffer });
      setHtmlContent(result.value);
      
      const blob = new Blob([result.value], { type: "text/html" });
      return {
        blob,
        fileName: `${file.name.replace(".docx", "")}.html`,
      };
    } catch (error) {
      console.error("Conversion error:", error);
      throw new Error("Failed to convert DOCX to HTML. Please ensure it is a valid Word document.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
          DOCX to HTML Converter
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Transform your Word documents into clean, semantic HTML code. 
          The easiest way to move your content from Word to the Web.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" 
          label="Supported: DOCX (Max 10MB)"
          multiple={false}
          maxSizeMB={10}
        >
          {htmlContent && (
            <div className="mt-8 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden shadow-lg">
              <div className="bg-gray-50 dark:bg-gray-800 px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
                <div className="flex items-center gap-2 font-semibold">
                  <Code className="w-5 h-5 text-red-500" />
                  <span>HTML Preview</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 px-3 py-1 rounded-full border border-yellow-100 dark:border-yellow-800">
                  <AlertTriangle className="w-3 h-3" />
                  <span>Formatting may vary from Word</span>
                </div>
              </div>
              <div className="p-8 max-h-[500px] overflow-y-auto prose dark:prose-invert max-w-none">
                <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
              </div>
            </div>
          )}
        </FileUpload>
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Bridging the Gap: Word to Web</h2>
        <p>
          Moving content from Microsoft Word to a website or blog has historically been a challenging task. Copying and pasting directly from Word often results in "dirty" code—full of unnecessary XML tags, inline styles, and non-standard formatting that can break your website's design and hurt your SEO. Our DOCX to HTML converter uses the powerful <code>mammoth.js</code> library to produce clean, semantic HTML that is ready for the modern web.
        </p>
        <p>
          Mammoth is designed to focus on the semantic structure of your document rather than its visual styling. It converts Word headings into HTML <code>&lt;h1&gt;</code>, <code>&lt;h2&gt;</code> tags, lists into <code>&lt;ul&gt;</code> and <code>&lt;ol&gt;</code>, and tables into standard HTML table structures. This ensures that your content is accessible, responsive, and easy to style with your own CSS.
        </p>

        <div className="p-4 bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 my-8 rounded-r-xl">
          <p className="text-sm text-red-800 dark:text-red-200 m-0">
            <strong>Important Note:</strong> This tool prioritizes clean code over visual perfection. It does not guarantee that every font, color, or precise layout from your Word document will be perfectly replicated. Complex Word features like text boxes, WordArt, or intricate page layouts may be simplified to ensure the resulting HTML remains clean and functional.
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-red-600">How to Convert DOCX to HTML</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload your document:</strong> Select your .docx file. Ensure it is a modern Word format (older .doc files are not supported).</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Automatic Conversion:</strong> Our engine reads the internal XML structure of your file and maps it to equivalent HTML elements instantly.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Preview and Export:</strong> View the live preview below the success message. Click the download button to get the final .html file.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Features of our Word Converter</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Code className="w-5 h-5" /> <span>Clean Semantic Markup</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Generates clean tags without the "mso-" prefixes or bulky inline styles common in other converters.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Globe className="w-5 h-5" /> <span>Web-Ready Tables</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Successfully converts Word tables into standard HTML table structures that work with responsive CSS frameworks.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <ShieldCheck className="w-5 h-5" /> <span>Privacy at its Core</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Conversion happens locally in your browser. Your private documents are never sent to a server for processing.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-red-600">
              <Info className="w-5 h-5" /> <span>Image Support</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Embedded images in your Word document are converted into Base64 encoded data URIs within the HTML file.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Why Professional Content Creators Love Clean HTML</h3>
        <p>
          If you've ever tried to manage a large website or a complex CMS like WordPress, you know that consistent HTML is the key to maintainability. Semantic HTML:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Improves Accessibility:</strong> Screen readers rely on tags like <code>&lt;h1&gt;</code> and <code>&lt;strong&gt;</code> to help visually impaired users navigate content.</li>
          <li><strong>Ensures Responsive Design:</strong> Clean code is easier to style with media queries, making sure your content looks great on phones, tablets, and desktops.</li>
          <li><strong>Speeds Up Page Loads:</strong> Removing thousands of lines of unnecessary Word formatting code can significantly reduce your web page's weight.</li>
          <li><strong>Better SEO:</strong> Search engines can more easily "crawl" and understand well-structured HTML, potentially improving your search rankings.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. We use 100% client-side technology to ensure your data stays on your machine. This commitment to security makes FileMagic a trusted partner for legal, medical, and corporate document processing. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-red-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I convert old .doc files?</h4>
            <p className="text-gray-600 dark:text-gray-400">Currently, we only support the modern .docx format. If you have an old .doc file, please open it in Word and "Save As" a .docx file before using our converter.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">What happens to the images in my document?</h4>
            <p className="text-gray-600 dark:text-gray-400">Images are extracted and embedded directly into the HTML code as Base64 strings. This means your images will show up in the preview and the final file without needing separate image files.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will my fonts be preserved?</h4>
            <p className="text-gray-600 dark:text-gray-400">No. Mammoth focuses on semantics (is this a heading? is this a list?) rather than styles. The resulting HTML will use your browser's or your website's default fonts.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a maximum file size?</h4>
            <p className="text-gray-600 dark:text-gray-400">We currently support documents up to 10MB, which is usually enough for even very large, image-heavy Word files.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">Merge PDF</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-red-400 transition-colors">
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
