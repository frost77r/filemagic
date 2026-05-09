"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { Table, FileSpreadsheet, ShieldCheck, Zap, HelpCircle, FileStack, FileJson, Download, Globe, Info, AlertTriangle } from "lucide-react";
import Link from "next/link";
import * as XLSX from "xlsx";

export default function ExcelToCsv() {
  const [isProcessing, setIsProcessing] = useState(false);

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    
    try {
      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const firstSheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[firstSheetName];
      const csvContent = XLSX.utils.sheet_to_csv(worksheet);
      
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      return {
        blob,
        fileName: `${file.name.split('.').slice(0, -1).join('.')}.csv`,
      };
    } catch (error) {
      console.error("Conversion error:", error);
      throw new Error("Failed to convert Excel to CSV. Please ensure it is a valid XLSX or XLS file.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
          Excel to CSV Converter
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Fast and secure way to convert your Excel spreadsheets (XLSX, XLS) to universal CSV format. 
          Everything stays in your browser for maximum privacy.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes=".xlsx,.xls,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel" 
          label="Supported: XLSX, XLS (Max 20MB)"
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Seamless Excel to CSV Conversion</h2>
        <p>
          In the world of data analysis and software engineering, the Comma-Separated Values (CSV) format remains one of the most reliable and universal methods for transferring information between different systems. While Microsoft Excel is the industry standard for creating and managing complex spreadsheets, its proprietary format can sometimes be a barrier when you need to import data into databases, statistical software, or custom applications. Our Excel to CSV converter bridges this gap, providing a quick, reliable, and secure way to extract your data.
        </p>
        <p>
          Whether you're a data scientist needing to clean a dataset, a developer importing records into a database, or a business professional moving data between legacy systems, our tool is designed to handle your spreadsheets with precision. We focus on maintaining the integrity of your data while stripping away the complex formatting that can often cause issues during the import process.
        </p>

        <div className="p-4 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 my-8 rounded-r-xl">
          <p className="text-sm text-green-800 dark:text-green-200 m-0">
            <strong>Pro Tip:</strong> CSV files are plain text, meaning they are much smaller than Excel files and can be opened by almost any software, including basic text editors. This makes them ideal for long-term data archival and cross-platform sharing.
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-green-600">How to Convert Excel to CSV</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload your spreadsheet:</strong> Select your .xlsx or .xls file. You can drag and drop it directly onto the upload area.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Instant Processing:</strong> Our tool reads the first sheet of your workbook and converts the cell values into a standard CSV structure immediately.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Download and Use:</strong> Once the conversion is complete, click the "Download Result" button to save your new CSV file to your computer.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Key Features of Our Converter</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Table className="w-5 h-5" /> <span>Accurate Data Extraction</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Preserves text values, numbers, and dates accurately during the conversion process from XLSX to CSV.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Zap className="w-5 h-5" /> <span>Blazing Fast Speed</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Powered by the robust <code>xlsx</code> library, conversion happens in milliseconds right in your browser.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <ShieldCheck className="w-5 h-5" /> <span>100% Client-Side</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your data never leaves your device. All processing is done locally, ensuring maximum security and privacy.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Globe className="w-5 h-5" /> <span>Universal Compatibility</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Generates standard CSV files that are compatible with Python (Pandas), R, MySQL, PostgreSQL, and more.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Why Choose CSV for Your Data?</h3>
        <p>
          Excel files are great for complex formatting and formulas, but they come with significant overhead. CSV files, on the other hand, are the "lowest common denominator" of data storage. They are:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Lightweight:</strong> Without the XML overhead of modern Excel files, CSVs can be significantly smaller, saving storage and bandwidth.</li>
          <li><strong>Text-Based:</strong> You can open a CSV in any text editor to verify the data or use command-line tools like <code>grep</code> and <code>awk</code> for quick analysis.</li>
          <li><strong>Version Control Friendly:</strong> Unlike binary Excel files, CSVs can be easily tracked in Git, allowing you to see exactly what data changed in each commit.</li>
          <li><strong>Future-Proof:</strong> Proprietary formats change over time, but plain text CSVs will remain readable for decades to come.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. Your financial records, customer lists, and internal reports remain strictly on your machine. We do not store, view, or transmit your data at any point. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-green-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Are my formulas preserved in the CSV?</h4>
            <p className="text-gray-600 dark:text-gray-400">No. CSV is a static data format. Our tool extracts the *results* of your formulas. For example, if a cell has <code>=2+2</code>, the CSV will contain the value <code>4</code>.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I convert multi-sheet workbooks?</h4>
            <p className="text-gray-600 dark:text-gray-400">Currently, our tool converts the first sheet of the Excel workbook. If you have data on multiple sheets, we recommend moving them to the first sheet or saving them as separate files before conversion.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Does this tool support older .xls files?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes! We support both the modern .xlsx format and the legacy .xls format used by older versions of Microsoft Excel.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a row limit?</h4>
            <p className="text-gray-600 dark:text-gray-400">Since processing happens in your browser, the limit is determined by your computer's memory. Most modern browsers can easily handle spreadsheets with tens of thousands of rows.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/csv-to-excel" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileSpreadsheet className="w-6 h-6 text-green-500" />
            <span className="font-medium">CSV to Excel</span>
          </Link>
          <Link href="/json-formatter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileJson className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">JSON Formatter</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. Created by frost. All rights reserved.
        </div>
      </div>
    </div>
  );
}
