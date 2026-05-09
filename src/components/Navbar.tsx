import Link from "next/link";
import { Wand2 } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-primary-600 dark:text-primary-500 font-bold text-xl">
          <Wand2 className="h-6 w-6" />
          <span>FileMagic</span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600 dark:text-gray-300">
          <Link href="/about" className="hover:text-primary-600 transition-colors">About</Link>
          <Link href="/jpg-to-pdf" className="hover:text-primary-600 transition-colors">JPG to PDF</Link>
          <Link href="/word-to-pdf" className="hover:text-primary-600 transition-colors">Office to PDF</Link>
          <Link href="/pdf-merge" className="hover:text-primary-600 transition-colors">Merge PDF</Link>
          <Link href="/pdf-split" className="hover:text-primary-600 transition-colors">Extract Page</Link>
        </nav>
      </div>
    </header>
  );
}
