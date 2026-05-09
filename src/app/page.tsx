import Link from "next/link";
import { 
  FileStack, Scissors, FileText, Image as ImageIcon, Lock, ShieldCheck, Zap, 
  ArrowRight, CheckCircle2, HelpCircle, Table, FileSpreadsheet, FileJson, 
  Type, Maximize, Code, RotateCw, Trash2, Images
} from "lucide-react";

export default function Home() {
  const toolCategories = [
    {
      title: "PDF Tools",
      tools: [
        { name: "Merge PDF", desc: "Combine multiple PDFs into one", href: "/pdf-merge", icon: <FileStack className="w-10 h-10 text-orange-500" />, color: "bg-orange-50" },
        { name: "Split PDF", desc: "Extract pages from your PDF", href: "/pdf-split", icon: <Scissors className="w-10 h-10 text-red-500" />, color: "bg-red-50" },
        { name: "Remove Pages", desc: "Delete specific pages from PDF", href: "/pdf-remove-pages", icon: <Trash2 className="w-10 h-10 text-red-600" />, color: "bg-red-100/50" },
        { name: "Rotate PDF", desc: "Rotate PDF pages 90/180/270°", href: "/pdf-rotate", icon: <RotateCw className="w-10 h-10 text-green-600" />, color: "bg-green-50" },
        { name: "JPG to PDF", desc: "Convert JPG/PNG to PDF", href: "/jpg-to-pdf", icon: <ImageIcon className="w-10 h-10 text-purple-500" />, color: "bg-purple-50" },
        { name: "Images to PDF", desc: "Merge multiple images into PDF", href: "/images-to-pdf", icon: <Images className="w-10 h-10 text-indigo-500" />, color: "bg-indigo-50" },
      ]
    },
    {
      title: "Image Tools",
      tools: [
        { name: "Compress", desc: "Reduce image file size locally", href: "/image-compressor", icon: <Zap className="w-10 h-10 text-orange-500" />, color: "bg-orange-50" },
        { name: "Resize Image", desc: "Change dimensions precisely", href: "/image-resizer", icon: <Maximize className="w-10 h-10 text-purple-500" />, color: "bg-purple-50" },
      ]
    },
    {
      title: "Document & Data",
      tools: [
        { name: "DOCX to HTML", desc: "Word to clean web code", href: "/docx-to-html", icon: <Code className="w-10 h-10 text-red-500" />, color: "bg-red-50" },
        { name: "Excel to CSV", desc: "Convert XLSX/XLS to CSV", href: "/excel-to-csv", icon: <Table className="w-10 h-10 text-green-600" />, color: "bg-green-50" },
        { name: "CSV to Excel", desc: "Turn CSV into Excel files", href: "/csv-to-excel", icon: <FileSpreadsheet className="w-10 h-10 text-green-500" />, color: "bg-green-50" },
      ]
    },
    {
      title: "Utility Tools",
      tools: [
        { name: "JSON Formatter", desc: "Format and validate JSON", href: "/json-formatter", icon: <FileJson className="w-10 h-10 text-yellow-500" />, color: "bg-yellow-50" },
        { name: "Word Counter", desc: "Count words and reading time", href: "/word-counter", icon: <Type className="w-10 h-10 text-blue-500" />, color: "bg-blue-50" },
      ]
    }
  ];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-16 md:py-24 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
            FileMagic: Pure Browser File Tools
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
            Experience the magic of secure, local file processing. 
            No uploads, no servers, just your browser and your data.
          </p>
          
          <div className="space-y-16">
            {toolCategories.map((category) => (
              <div key={category.title} className="text-left">
                <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 text-gray-900 dark:text-white">
                  <span className="w-1.5 h-8 bg-primary-600 rounded-full"></span>
                  {category.title}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {category.tools.map((tool) => (
                    <Link 
                      key={tool.href} 
                      href={tool.href} 
                      className="group glass-panel hover:border-primary-400 transition-all hover:scale-[1.02] rounded-3xl p-6 flex items-start gap-5 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-800 bg-white dark:bg-gray-950"
                    >
                      <div className={`w-16 h-16 ${tool.color} dark:bg-opacity-10 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                        {tool.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-bold text-lg group-hover:text-primary-600 transition-colors">{tool.name}</span>
                        <span className="text-sm text-gray-500 mt-1">{tool.desc}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="w-full py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-950 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="w-14 h-14 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6 text-green-600">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Privacy First</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We leverage modern Web APIs to process files directly in your browser. Your documents never reach our infrastructure, ensuring absolute privacy.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-950 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6 text-blue-600">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Local Speed</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              No waiting for uploads or server queues. Your computer&apos;s own hardware does the work, making most operations near-instantaneous.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-950 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="w-14 h-14 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mb-6 text-purple-600">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Serverless Architecture</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              FileMagic is built to run entirely on the edge. By removing server-side processing, we eliminate the most common security risks in file conversion.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Article */}
      <section className="w-full py-20 px-4 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="prose dark:prose-invert max-w-none">
            <h2 className="text-3xl font-bold mb-8 text-center">A New Era of Online Document Tools</h2>
            <p>
              Traditional online converters follow a risky pattern: you upload your private files to their servers, wait for them to process, and then download them. At FileMagic, we believe there&apos;s a better, more secure way. By utilizing the latest advancements in WebAssembly and browser-based JavaScript libraries, we&apos;ve moved the &quot;magic&quot; from our servers directly to your device.
            </p>

            <h3 className="text-2xl font-bold mt-10 mb-4">Why Local Processing Matters</h3>
            <p>
              When you use a browser-based tool, you keep complete control over your data. Whether you&apos;re merging sensitive legal contracts, compressing family photos, or converting financial spreadsheets, the data never leaves your sight. This approach offers several key benefits:
            </p>
            <ul className="grid md:grid-cols-2 gap-4 list-none pl-0">
              <li className="flex items-start gap-2 bg-white dark:bg-gray-950 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                <span><strong>Security:</strong> No risk of server-side data breaches or unauthorized access to your files.</span>
              </li>
              <li className="flex items-start gap-2 bg-white dark:bg-gray-950 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                <span><strong>Compliance:</strong> Easily meet strict data residency and privacy requirements for work or school.</span>
              </li>
              <li className="flex items-start gap-2 bg-white dark:bg-gray-950 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                <span><strong>Speed:</strong> Zero upload time and zero download latency for processed files.</span>
              </li>
              <li className="flex items-start gap-2 bg-white dark:bg-gray-950 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                <span><strong>Reliability:</strong> Tools work as long as your browser is open, regardless of our server load.</span>
              </li>
            </ul>

            <h3 className="text-2xl font-bold mt-12 mb-4">Our Commitment to frost&apos;s Vision</h3>
            <p>
              FileMagic is an independent project maintained by <strong>frost</strong>. The vision is simple: provide professional-grade utilities that respect the user. We don&apos;t require accounts, we don&apos;t track your files, and we don&apos;t hide features behind paywalls. Our revenue comes solely from non-intrusive advertisements, allowing us to keep these high-quality tools free for everyone while continuing to innovate in the client-side document space.
            </p>
          </div>
          
          <div className="mt-16 flex justify-center">
            <Link href="/about" className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg hover:shadow-primary-500/25">
              Learn More About frost&apos;s Mission <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center flex items-center justify-center gap-3">
            <HelpCircle className="w-8 h-8 text-primary-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">Are my files really processed in my browser?</h3>
              <p className="text-gray-600 dark:text-gray-400">Yes! For all core tools, the actual conversion, merging, or editing logic is written in JavaScript and runs inside your browser tab. Your data never leaves your computer.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">Is FileMagic free to use?</h3>
              <p className="text-gray-600 dark:text-gray-400">Absolutely. We provide all our tools for free. We support our hosting costs through Google AdSense advertisements.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">What are the file size limits?</h3>
              <p className="text-gray-600 dark:text-gray-400">To ensure smooth browser performance, we generally limit files to 20MB. Some image and document tools may have a 10MB limit to prevent browser memory issues.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">Do I need to install any software?</h3>
              <p className="text-gray-600 dark:text-gray-400">No installation is required. FileMagic works on all modern browsers (Chrome, Firefox, Safari, Edge) on both desktop and mobile devices.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">How can I contact frost?</h3>
              <p className="text-gray-600 dark:text-gray-400">You can reach out via email at <strong>newfrost77r1@gmail.com</strong> for support, bug reports, or tool suggestions.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
