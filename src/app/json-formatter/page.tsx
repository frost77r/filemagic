"use client";

import { useState } from "react";
import FileUpload from "@/components/FileUpload";
import { FileJson, Code, ShieldCheck, Zap, HelpCircle, FileStack, Download, Globe, Info, Braces, Check, Copy, AlertCircle, Maximize2, Minimize2 } from "lucide-react";
import Link from "next/link";

export default function JsonFormatter() {
  const [jsonInput, setJsonInput] = useState<string>("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const text = await file.text();
    setJsonInput(text);
    
    try {
      const parsed = JSON.parse(text);
      const formatted = JSON.stringify(parsed, null, 2);
      const blob = new Blob([formatted], { type: "application/json" });
      return {
        blob,
        fileName: file.name.endsWith('.json') ? file.name : `${file.name}.json`,
      };
    } catch (err) {
      setError("Invalid JSON file content.");
      throw new Error("Invalid JSON file content.");
    }
  };

  const handleFormat = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed, null, 2));
      setError(null);
      setSuccess("JSON formatted successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      setJsonInput(JSON.stringify(parsed));
      setError(null);
      setSuccess("JSON minified successfully!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
    }
  };

  const handleValidate = () => {
    try {
      JSON.parse(jsonInput);
      setError(null);
      setSuccess("JSON is valid!");
      setTimeout(() => setSuccess(null), 3000);
    } catch (err: any) {
      setError(`Invalid JSON: ${err.message}`);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonInput);
    setSuccess("Copied to clipboard!");
    setTimeout(() => setSuccess(null), 3000);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonInput], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-yellow-600 to-yellow-400 bg-clip-text text-transparent">
          JSON Formatter & Validator
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Clean, format, and validate your JSON data instantly. 
          Use the editor below or upload a file. 100% private and secure.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-16">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Code className="w-5 h-5 text-yellow-500" />
              JSON Input
            </h2>
            <div className="flex gap-2">
              <button 
                onClick={handleFormat}
                className="px-3 py-1 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400 rounded-lg text-sm font-medium hover:bg-yellow-200 transition-colors flex items-center gap-1"
              >
                <Maximize2 className="w-3 h-3" /> Format
              </button>
              <button 
                onClick={handleMinify}
                className="px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-1"
              >
                <Minimize2 className="w-3 h-3" /> Minify
              </button>
            </div>
          </div>
          <textarea
            value={jsonInput}
            onChange={(e) => setJsonInput(e.target.value)}
            placeholder='{"paste": "your JSON here"}'
            className="w-full h-[400px] p-6 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 font-mono text-sm focus:ring-2 focus:ring-yellow-500 outline-none transition-all shadow-inner"
          />
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={handleValidate}
              className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 px-6 rounded-full transition-colors flex items-center justify-center gap-2"
            >
              <Braces className="w-5 h-5" /> Validate
            </button>
            <button 
              onClick={handleCopy}
              disabled={!jsonInput}
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Copy className="w-5 h-5" /> Copy
            </button>
            <button 
              onClick={handleDownload}
              disabled={!jsonInput}
              className="px-6 py-3 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
            >
              <Download className="w-5 h-5" /> Download
            </button>
          </div>
          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-2xl flex items-center gap-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{error}</p>
            </div>
          )}
          {success && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 text-green-700 dark:text-green-400 rounded-2xl flex items-center gap-2">
              <Check className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm">{success}</p>
            </div>
          )}
        </div>
        <div className="flex flex-col">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <FileJson className="w-5 h-5 text-yellow-500" />
            Upload JSON File
          </h2>
          <FileUpload 
            onProcess={handleProcess}
            acceptedTypes=".json,application/json" 
            label="Upload .json file to format"
            multiple={false}
            maxSizeMB={5}
          />
          <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-100 dark:border-yellow-900/30 rounded-3xl">
            <h3 className="font-bold text-yellow-800 dark:text-yellow-400 mb-2 flex items-center gap-2">
              <Info className="w-4 h-4" /> Why Format JSON?
            </h3>
            <p className="text-sm text-yellow-700 dark:text-yellow-500 leading-relaxed">
              JSON (JavaScript Object Notation) is often generated in a "minified" or "compressed" format to save space. While great for computers, it's nearly impossible for humans to read. Formatting (or "prettifying") adds indentation and line breaks, making it easy to debug and understand the data structure.
            </p>
          </div>
        </div>
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">The Essential Guide to JSON Formatting</h2>
        <p>
          In modern web development, JSON has become the de facto standard for data exchange. Its simplicity and compatibility with almost every programming language make it indispensable for APIs, configuration files, and data storage. However, the very thing that makes JSON efficient—its lack of mandatory whitespace—can also make it a nightmare for developers to read and debug. Our JSON Formatter is designed to solve this problem, providing a suite of tools to beautify, compress, and validate your data in real-time.
        </p>
        <p>
          Beyond simple formatting, our tool offers a robust validation engine. One missing comma or a misplaced curly brace can crash an entire application. By using our validator, you can catch these syntax errors before they make it into your code. We've built this tool to be fast, responsive, and, most importantly, secure. Since all processing happens in your browser, you can safely format JSON containing sensitive configuration data or API keys without fear of them being logged on a server.
        </p>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 my-8 rounded-r-xl">
          <p className="text-sm text-yellow-800 dark:text-yellow-200 m-0">
            <strong>Deep Dive:</strong> JSON was originally based on JavaScript object syntax but is now a language-independent data format. It is officially defined in RFC 8259, which we adhere to for all validation.
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-yellow-600">How to Use the JSON Formatter</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Input your data:</strong> Either paste your raw JSON string into the editor or upload a .json file. You'll see the results instantly.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Choose your action:</strong> Use "Format" to make it readable, "Minify" to remove whitespace for production, or "Validate" to check for syntax errors.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Output and Share:</strong> Copy the result to your clipboard or download it as a new .json file for your project.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Powerful Features for Developers</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600">
              <Braces className="w-5 h-5" /> <span>Syntax Validation</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Instantly identifies errors in your JSON structure, including missing quotes, brackets, or trailing commas.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600">
              <Maximize2 className="w-5 h-5" /> <span>Pretty Print</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Adds 2-space indentation and proper line wrapping to even the most complex, nested JSON objects.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600">
              <Minimize2 className="w-5 h-5" /> <span>JSON Minification</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Reduces file size by stripping all unnecessary whitespace, perfect for optimizing network requests.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-yellow-600">
              <ShieldCheck className="w-5 h-5" /> <span>Privacy Protected</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">No data is sent to a server. All operations are performed locally in your browser session.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Why JSON Integrity Matters</h3>
        <p>
          Working with malformed JSON can lead to frustrating "silent failures" in your applications. Our formatter helps you maintain high data quality standards by:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Catching Trailing Commas:</strong> While allowed in JavaScript objects, trailing commas are illegal in strict JSON and can cause errors in many parsers.</li>
          <li><strong>Verifying Quote Types:</strong> JSON requires double quotes for keys and string values. Our validator ensures you're not using single quotes.</li>
          <li><strong>Checking Nesting Levels:</strong> Easily visualize deep data structures to ensure your logic is accessing the correct property levels.</li>
          <li><strong>Standardizing Output:</strong> Consistent formatting makes it much easier to compare changes in version control systems like Git.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. This is critical for developers who work with proprietary data or sensitive environment variables. Your data never leaves your computer, and we never store any of the content you paste or upload. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-yellow-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I format huge JSON files?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes! Since the processing happens on your machine, it depends on your browser's performance. Files up to several megabytes are usually processed instantly.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Does this tool support JSON5 or CSON?</h4>
            <p className="text-gray-600 dark:text-gray-400">Currently, we support the standard JSON format (RFC 8259). Comments and unquoted keys are not supported as they are not valid standard JSON.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">What is the difference between Format and Minify?</h4>
            <p className="text-gray-600 dark:text-gray-400">Format adds whitespace to make the code readable for humans. Minify removes all whitespace to make the data as small as possible for machine processing.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is my data secure if I paste it here?</h4>
            <p className="text-gray-600 dark:text-gray-400">Absolutely. Unlike many other online tools, we don't use server-side scripts for formatting. Your data stays in your browser's memory and is gone when you close the tab.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/word-counter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-yellow-400 transition-colors">
            <FileStack className="w-6 h-6 text-blue-500" />
            <span className="font-medium">Word Counter</span>
          </Link>
          <Link href="/excel-to-csv" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-yellow-400 transition-colors">
            <Globe className="w-6 h-6 text-green-500" />
            <span className="font-medium">Excel to CSV</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. Created by frost. All rights reserved.
        </div>
      </div>
    </div>
  );
}
