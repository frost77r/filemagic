import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 text-center md:text-left">
          <div>
            <h3 className="font-bold text-lg mb-4">FileMagic</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
              Professional-grade document utility tools, built for simplicity and privacy. 
              Convert, merge, and split your files with ease.
            </p>
          </div>
          <div>
            <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400 mb-4">Tools</h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li><Link href="/jpg-to-pdf" className="hover:text-primary-600">JPG to PDF</Link></li>
              <li><Link href="/word-to-pdf" className="hover:text-primary-600">Office to PDF</Link></li>
              <li><Link href="/pdf-merge" className="hover:text-primary-600">Merge PDF</Link></li>
              <li><Link href="/pdf-split" className="hover:text-primary-600">Extract First Page</Link></li>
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
          <p>&copy; {new Date().getFullYear()} FileMagic. All rights reserved. Professional online file conversion tools.</p>
        </div>
      </div>
    </footer>
  );
}
