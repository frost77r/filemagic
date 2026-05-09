"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { FileSpreadsheet, Table, ShieldCheck, Zap, HelpCircle, FileStack, FileJson, Download, Globe, Info, FileText } from "lucide-react";
import Link from "next/link";
import * as XLSX from "xlsx";

export default function CsvToExcel() {
  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const text = await file.text();
    
    try {
      const workbook = XLSX.read(text, { type: "string" });
      const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
      
      const blob = new Blob([excelBuffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
      return {
        blob,
        fileName: `${file.name.split('.').slice(0, -1).join('.')}.xlsx`,
      };
    } catch (error) {
      console.error("Conversion error:", error);
      throw new Error("Failed to convert CSV to Excel. Please ensure it is a valid CSV file.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-green-600 to-green-400 bg-clip-text text-transparent">
          CSV to Excel Converter
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Turn your raw CSV data into professional Excel spreadsheets (XLSX) in seconds. 
          This tool is designed to process files locally in your browser when supported.
        </p>
      </div>

      <div className="mb-16">
        <FileUpload 
          onProcess={handleProcess}
          acceptedTypes=".csv,text/csv" 
          label="Supported: CSV (Max 20MB)"
          multiple={false}
          maxSizeMB={20}
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Empower Your Data: CSV to Excel</h2>
        <p>
          CSV files are the backbone of data exchange, but they lack the rich features, formatting capabilities, and analytical tools that Microsoft Excel offers. Our CSV to Excel converter is designed to help you transition from raw, comma-separated text to a fully-featured XLSX spreadsheet. Whether you're dealing with exported reports from a CRM, log files from a server, or datasets from a research project, converting to Excel opens up a world of possibilities for data visualization and manipulation.
        </p>
        <p>
          By converting your CSV to Excel, you gain access to powerful features like conditional formatting, pivot tables, complex formulas, and built-in charting tools. This transformation makes your data not just readable, but actionable. Our tool ensures that the conversion is clean, maintaining the correct data types and structure so you can start working on your analysis immediately.
        </p>

        <div className="p-4 bg-green-50 dark:bg-green-900/20 border-l-4 border-green-500 my-8 rounded-r-xl">
          <p className="text-sm text-green-800 dark:text-green-200 m-0">
            <strong>Why XLSX?</strong> Modern .xlsx files use XML-based compression, making them much more efficient than the old .xls format. They support over a million rows and are the standard for professional business communication.
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-green-600">How to Convert CSV to Excel</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Select your CSV:</strong> Click the upload area or drag your .csv file into the box. We support various delimiters automatically.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Automated Mapping:</strong> Our engine parses the text file, identifies the columns, and maps them into an Excel worksheet structure locally.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Download XLSX:</strong> Your professional Excel file is ready in seconds. Click download to save it and start your analysis in Microsoft Excel or Google Sheets.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Features for Professionals</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <FileSpreadsheet className="w-5 h-5" /> <span>Smart Data Typing</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Automatically detects numbers and dates within your CSV to ensure they are treated correctly in Excel.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Table className="w-5 h-5" /> <span>Table Structure Preservation</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Maintains the tabular integrity of your data, ensuring that every row and column is perfectly aligned.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <ShieldCheck className="w-5 h-5" /> <span>Privacy First Design</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">This tool is designed to process files locally in your browser when supported. For this tool, files are not intentionally uploaded to our server. However, users should avoid uploading highly sensitive, confidential, or legally restricted files.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-green-600">
              <Zap className="w-5 h-5" /> <span>Instant Results</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">No waiting in queues or processing delays. Our client-side technology delivers results as fast as your hardware allows.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Excel vs. CSV: When to Convert?</h3>
        <p>
          While CSV is great for machines, Excel is built for humans. You should consider converting your CSV files to Excel when:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Presenting Data:</strong> Use Excel's styling options to create professional-looking reports for stakeholders.</li>
          <li><strong>Performing Complex Calculations:</strong> Leverage Excel's library of hundreds of functions for advanced financial or statistical analysis.</li>
          <li><strong>Building Dashboards:</strong> Create interactive charts and slicers to visualize trends and patterns in your data.</li>
          <li><strong>Data Cleaning:</strong> Use Excel's "Find and Replace" and filtering tools to quickly clean and organize large datasets.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy Note</h3>
        <p>
          This tool is designed to process files locally in your browser when supported. For this tool, files are not intentionally uploaded to our server. However, users should avoid uploading highly sensitive, confidential, or legally restricted files.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-green-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">What delimiters are supported?</h4>
            <p className="text-gray-600 dark:text-gray-400">Our tool automatically detects common delimiters such as commas, semicolons, and tabs. If your file uses a standard CSV format, it should work perfectly.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will special characters (UTF-8) be preserved?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes! We use modern encoding standards to ensure that international characters and symbols in your CSV are correctly preserved in the Excel output.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I convert very large CSV files?</h4>
            <p className="text-gray-600 dark:text-gray-400">Excel (XLSX) supports up to 1,048,576 rows. As long as your CSV is within this limit and your browser has enough memory, our tool can handle it.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Do I need Microsoft Excel installed to use this?</h4>
            <p className="text-gray-600 dark:text-gray-400">No. Our tool generates the .xlsx file independently. You can then open the resulting file in Excel, Google Sheets, LibreOffice, or any other compatible software.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/excel-to-csv" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <Table className="w-6 h-6 text-green-600" />
            <span className="font-medium">Excel to CSV</span>
          </Link>
          <Link href="/word-counter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-green-400 transition-colors">
            <FileText className="w-6 h-6 text-blue-500" />
            <span className="font-medium">Word Counter</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. All rights reserved.
        </div>
      </div>
    </div>
  );
}
