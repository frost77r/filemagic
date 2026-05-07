import Link from "next/link";
import { FileStack, Scissors, FileText, Image as ImageIcon, FileSpreadsheet, Lock, Trash2, Zap, Minimize2 } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
          Fast & Secure File Magic
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
          Professional PDF tools, self-hosted for maximum privacy. No registration, no tracking.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/jpg-to-pdf" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md">
            <ImageIcon className="w-10 h-10 text-purple-500 mb-3" />
            <span className="font-medium text-center">JPG to PDF</span>
          </Link>
          <Link href="/word-to-pdf" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md">
            <FileText className="w-10 h-10 text-blue-500 mb-3" />
            <span className="font-medium text-center">Office to PDF</span>
          </Link>
          <Link href="/pdf-merge" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md">
            <FileStack className="w-10 h-10 text-orange-500 mb-3" />
            <span className="font-medium text-center">Merge PDF</span>
          </Link>
          <Link href="/pdf-split" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md">
            <Scissors className="w-10 h-10 text-red-500 mb-3" />
            <span className="font-medium text-center">Split PDF</span>
          </Link>
          <Link href="/pdf-compress" className="glass-panel hover:border-primary-400 transition-colors rounded-2xl p-6 flex flex-col items-center w-40 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-md opacity-75">
            <Minimize2 className="w-10 h-10 text-cyan-500 mb-3" />
            <span className="font-medium text-center text-sm">Compress (Soon)</span>
          </Link>
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 px-4">
        <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600">
            <Zap className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Private Processing</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Files are processed locally on our secure server and never shared with third parties.</p>
        </div>
        <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mx-auto mb-4 text-green-600">
            <Lock className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">SSL Security</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">All transfers are encrypted with 256-bit SSL technology.</p>
        </div>
        <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="w-16 h-16 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mx-auto mb-4 text-purple-600">
            <Trash2 className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold mb-2">Immediate Cleanup</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Temporary files are deleted immediately after the conversion process completes.</p>
        </div>
      </div>
    </div>
  );
}
