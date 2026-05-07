import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 py-8">
      <div className="container mx-auto px-4 text-center text-sm text-gray-500 dark:text-gray-400 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} FileMagic. All rights reserved.</p>
        <div className="flex gap-4">
          <Link href="/privacy-policy" className="hover:text-gray-900 dark:hover:text-gray-100">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-gray-900 dark:hover:text-gray-100">Terms of Service</Link>
          <Link href="/contact" className="hover:text-gray-900 dark:hover:text-gray-100">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
