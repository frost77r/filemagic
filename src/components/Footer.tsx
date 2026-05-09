import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-12 mt-20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12 text-center md:text-left">
          <div className="lg:col-span-2">
            <h3 className="font-bold text-lg mb-4 text-primary-600">FileMagic</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed max-w-sm">
              Professional-grade document utility tools, built for simplicity and privacy.
              Most tools run locally in your browser, helping reduce the need to upload files for supported tasks.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">PDF & Image</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/pdf-merge" className="hover:text-primary-600">Merge PDF</Link></li>
              <li><Link href="/pdf-split" className="hover:text-primary-600">Split PDF</Link></li>
              <li><Link href="/pdf-remove-pages" className="hover:text-primary-600">Remove Pages</Link></li>
              <li><Link href="/pdf-rotate" className="hover:text-primary-600">Rotate PDF</Link></li>
              <li><Link href="/image-compressor" className="hover:text-primary-600">Compress Image</Link></li>
              <li><Link href="/image-resizer" className="hover:text-primary-600">Resize Image</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">Data & Text</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/excel-to-csv" className="hover:text-primary-600">Excel to CSV</Link></li>
              <li><Link href="/csv-to-excel" className="hover:text-primary-600">CSV to Excel</Link></li>
              <li><Link href="/docx-to-html" className="hover:text-primary-600">DOCX to HTML</Link></li>
              <li><Link href="/json-formatter" className="hover:text-primary-600">JSON Formatter</Link></li>
              <li><Link href="/word-counter" className="hover:text-primary-600">Word Counter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">Information</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/about" className="hover:text-primary-600">About Us</Link></li>
              <li><Link href="/file-security" className="hover:text-primary-600">File Security</Link></li>
              <li><Link href="/disclaimer" className="hover:text-primary-600">Disclaimer</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-primary-600">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-primary-600">Terms of Service</Link></li>
              <li><Link href="/contact" className="hover:text-primary-600">Contact</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-gray-100 dark:border-gray-800 text-center text-xs text-gray-400">
          <p className="mb-2">Most tools run locally in your browser, helping reduce the need to upload files for supported tasks.</p>
          <p>&copy; {new Date().getFullYear()} FileMagic. All rights reserved. Professional online file conversion tools.</p>
        </div>
      </div>
    </footer>
  );
}
