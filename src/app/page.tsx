import Link from "next/link";
import { FileText, Image as ImageIcon, FileSpreadsheet, Lock, Trash2, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
          Fast & Secure File Converter
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Convert PDF, Word, Excel and Images online for free. No registration required.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/pdf-to-word" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md">
            <FileText className="w-10 h-10 text-primary-500 mb-3" />
            <span className="font-medium text-center">PDF to Word</span>
          </Link>
          <Link href="/word-to-pdf" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md">
            <FileText className="w-10 h-10 text-blue-500 mb-3" />
            <span className="font-medium text-center">Word to PDF</span>
          </Link>
          <Link href="/jpg-to-pdf" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md">
            <ImageIcon className="w-10 h-10 text-purple-500 mb-3" />
            <span className="font-medium text-center">JPG to PDF</span>
          </Link>
          <Link href="/excel-to-pdf" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md">
            <FileSpreadsheet className="w-10 h-10 text-green-600 mb-3" />
            <span className="font-medium text-center">Excel to PDF</span>
          </Link>
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 px-4">
        <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
            <Zap className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Lightning Fast</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Our cloud servers process your files in seconds, saving you valuable time.</p>
        </div>
        <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">256-bit Encryption</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Files are encrypted with SSL during transfer and at rest.</p>
        </div>
        <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="w-16 h-16 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
            <Trash2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Auto-Delete</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Files are automatically deleted from our servers after 2 hours.</p>
        </div>
      </div>
    </div>
  );
}
