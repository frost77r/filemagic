"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { 
  FileStack, Scissors, FileText, Image as ImageIcon, Lock, ShieldCheck, Zap, 
  ArrowRight, CheckCircle2, HelpCircle, Table, FileSpreadsheet, FileJson, 
  Type, Maximize, Code, RotateCw, Trash2, Images, Search
} from "lucide-react";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");

  const allCategories = [
    {
      id: "pdf-tools",
      title: "PDF Tools",
      tools: [
        { name: "Merge PDF", desc: "Combine multiple PDFs into one", href: "/pdf-merge", icon: <FileStack className="w-6 h-6 text-orange-500" />, color: "bg-orange-50", popular: true },
        { name: "Split PDF", desc: "Extract pages from your PDF", href: "/pdf-split", icon: <Scissors className="w-6 h-6 text-red-500" />, color: "bg-red-50" },
        { name: "Remove Pages", desc: "Delete specific pages from PDF", href: "/pdf-remove-pages", icon: <Trash2 className="w-6 h-6 text-red-600" />, color: "bg-red-50", popular: true },
        { name: "Rotate PDF", desc: "Rotate PDF pages 90/180/270°", href: "/pdf-rotate", icon: <RotateCw className="w-6 h-6 text-green-600" />, color: "bg-green-50" },
        { name: "JPG to PDF", desc: "Convert JPG/PNG to PDF", href: "/jpg-to-pdf", icon: <ImageIcon className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
        { name: "Images to PDF", desc: "Merge multiple images into PDF", href: "/images-to-pdf", icon: <Images className="w-6 h-6 text-indigo-500" />, color: "bg-indigo-50", popular: true },
      ]
    },
    {
      id: "image-tools",
      title: "Image Tools",
      tools: [
        { name: "Compress Image", desc: "Reduce image file size locally", href: "/image-compressor", icon: <Zap className="w-6 h-6 text-orange-500" />, color: "bg-orange-50", popular: true },
        { name: "Resize Image", desc: "Change dimensions precisely", href: "/image-resizer", icon: <Maximize className="w-6 h-6 text-purple-500" />, color: "bg-purple-50" },
      ]
    },
    {
      id: "data-tools",
      title: "Document & Data Tools",
      tools: [
        { name: "DOCX to HTML", desc: "Word to clean web code", href: "/docx-to-html", icon: <Code className="w-6 h-6 text-red-500" />, color: "bg-red-50" },
        { name: "Excel to CSV", desc: "Convert XLSX/XLS to CSV", href: "/excel-to-csv", icon: <Table className="w-6 h-6 text-green-600" />, color: "bg-green-50" },
        { name: "CSV to Excel", desc: "Turn CSV into Excel files", href: "/csv-to-excel", icon: <FileSpreadsheet className="w-6 h-6 text-green-500" />, color: "bg-green-50" },
      ]
    },
    {
      id: "utility-tools",
      title: "Text & Utility Tools",
      tools: [
        { name: "JSON Formatter", desc: "Format and validate JSON", href: "/json-formatter", icon: <FileJson className="w-6 h-6 text-yellow-500" />, color: "bg-yellow-50", popular: true },
        { name: "Word Counter", desc: "Count words and reading time", href: "/word-counter", icon: <Type className="w-6 h-6 text-blue-500" />, color: "bg-blue-50", popular: true },
      ]
    }
  ];

  const popularTools = useMemo(() => {
    const popular: any[] = [];
    allCategories.forEach(cat => {
      cat.tools.forEach(tool => {
        if ((tool as any).popular) popular.push(tool);
      });
    });
    return popular;
  }, [allCategories]);

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) return allCategories;
    
    const query = searchQuery.toLowerCase();
    return allCategories.map(category => ({
      ...category,
      tools: category.tools.filter(tool => 
        tool.name.toLowerCase().includes(query) || 
        tool.desc.toLowerCase().includes(query)
      )
    })).filter(category => category.tools.length > 0);
  }, [searchQuery]);

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full pt-12 pb-16 md:pt-20 md:pb-24 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
            Free Browser-Based File Tools
          </h1>
          <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto">
            Edit PDFs, compress images, convert data files, and format text directly in your browser — no account required.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto mb-10 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search tools..."
              className="block w-full pl-11 pr-4 py-4 border border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-950 shadow-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search tools"
            />
          </div>

          {/* Popular Tools Quick Access */}
          {!searchQuery && (
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              <span className="text-sm font-medium text-gray-400 mr-2 self-center">Popular:</span>
              {popularTools.map((tool) => (
                <Link
                  key={`pop-${tool.href}`}
                  href={tool.href}
                  className="px-4 py-1.5 bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-full text-sm font-medium hover:text-primary-600 hover:border-primary-200 transition-all shadow-sm"
                >
                  {tool.name}
                </Link>
              ))}
            </div>
          )}
          
          <div className="space-y-12">
            {/* Future ad slot: place responsive ad here, away from upload/download buttons */}
            {/* <div className="w-full h-24 bg-gray-100 dark:bg-gray-800/50 rounded-xl flex items-center justify-center text-gray-400 text-sm">Ad Placeholder</div> */}

            {filteredCategories.map((category) => (
              <div key={category.id} id={category.id} className="text-left scroll-mt-20">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-3 text-gray-900 dark:text-white">
                  <span className="w-1.5 h-6 bg-primary-600 rounded-full"></span>
                  {category.title}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {category.tools.map((tool) => (
                    <Link 
                      key={tool.href} 
                      href={tool.href} 
                      className="group p-4 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-md hover:border-primary-200 transition-all flex flex-col"
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <div className={`w-10 h-10 ${tool.color} dark:bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                          {tool.icon}
                        </div>
                        <span className="font-bold text-base group-hover:text-primary-600 transition-colors line-clamp-1">{tool.name}</span>
                      </div>
                      <p className="text-xs text-gray-500 line-clamp-1 mb-3">{tool.desc}</p>
                      <div className="mt-auto flex items-center text-[10px] font-bold uppercase tracking-wider text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
                        Open tool <ArrowRight className="w-3 h-3 ml-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}

            {filteredCategories.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-gray-500">No tools found matching &quot;{searchQuery}&quot;</p>
                <button 
                  onClick={() => setSearchQuery("")}
                  className="mt-4 text-primary-600 font-medium hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="w-full py-16 px-4 border-t border-gray-100 dark:border-gray-900">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-4 text-green-600">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Privacy Focused</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Most tools process files locally in your browser. For supported tools, files are not uploaded to our server.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-4 text-blue-600">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Local Processing</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Local processing reduces the need to upload private files to external servers, making operations fast and secure.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-6">
            <div className="w-12 h-12 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mb-4 text-purple-600">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold mb-2">Secure by Design</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              By utilizing modern browser APIs, we minimize data exposure and provide a safer alternative to traditional online converters.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Article */}
      <section className="w-full py-16 px-4 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-3xl mx-auto">
          <div className="prose dark:prose-invert max-w-none">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center">Why local-first tools matter</h2>
            <p className="text-gray-600 dark:text-gray-300">
              Traditional online converters often require you to upload private files to their servers, wait for processing, and then download them. This process introduces unnecessary privacy risks and latency. At FileMagic, we leverage WebAssembly and modern browser APIs to move the processing logic directly to your device.
            </p>
            <p className="text-gray-600 dark:text-gray-300">
              When you use a local-first tool, you maintain better control over your data. Whether you&apos;re merging legal documents or compressing photos, the primary processing happens in your browser. This approach offers enhanced security, as it avoids server-side storage of your sensitive files, and improves speed by eliminating upload and download wait times. It&apos;s a more efficient, modern way to handle common file tasks.
            </p>
            <div className="mt-6 text-center">
              <Link href="/file-security" className="text-primary-600 font-medium hover:underline flex items-center justify-center gap-1">
                Learn more about file security <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <h3 className="text-xl font-bold mt-12 mb-4 text-center">Built for everyday private file tasks</h3>
            <p className="text-center text-gray-600 dark:text-gray-300">
              FileMagic is an independent browser-based utility project focused on simple, useful tools for common PDF, image, document, and data tasks. We aim to provide professional-grade utilities that respect user privacy. We don&apos;t require accounts, and we strive to keep these tools free and accessible for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-16 px-4">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-10 text-center flex items-center justify-center gap-3">
            <HelpCircle className="w-6 h-6 text-primary-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {[
              {
                q: "Are my files uploaded to a server?",
                a: "Most FileMagic tools process files directly in your browser using JavaScript and WebAssembly. In these cases, your files never leave your device. For certain complex conversions that may require server assistance, we use secure, transient processing where files are deleted immediately after the task is complete."
              },
              {
                q: "Is FileMagic free to use?",
                a: "Yes, all tools on FileMagic are completely free. We may display non-intrusive advertisements to support hosting and ongoing development costs."
              },
              {
                q: "What are the file size limits?",
                a: "To ensure stable browser performance, most tools have a limit of 20MB. Some memory-intensive image or PDF tools may have a 10MB limit to prevent your browser tab from crashing."
              },
              {
                q: "Which browsers are supported?",
                a: "FileMagic works best on modern browsers including Chrome, Firefox, Safari, and Edge. We recommend keeping your browser updated to the latest version for the best performance and security."
              },
              {
                q: "How can I report a bug?",
                a: "We appreciate your feedback! If you encounter any issues or have suggestions for new tools, please contact us through our contact page or email us at support@filemagic.com."
              }
            ].map((faq, i) => (
              <div key={i} className="p-5 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 shadow-sm">
                <h3 className="font-bold text-base mb-2">{faq.q}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Future ad slot: place responsive ad here, away from buttons */}
      {/* <div className="w-full py-8 flex justify-center">
        <div className="w-full max-w-4xl h-32 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-400 text-xs">
          Future Ad Slot
        </div>
      </div> */}
    </div>
  );
}
