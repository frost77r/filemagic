import { Minimize2 } from "lucide-react";
import Link from "next/link";

export default function PdfCompress() {
  return (
    <div className="container mx-auto px-4 py-24 text-center">
      <div className="w-20 h-20 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400 rounded-full flex items-center justify-center mx-auto mb-6">
        <Minimize2 className="w-10 h-10" />
      </div>
      <h1 className="text-4xl font-bold mb-4">PDF Compression</h1>
      <p className="text-xl text-gray-600 dark:text-gray-400 mb-8 max-w-lg mx-auto">
        This feature is coming soon! We are working on integrating Ghostscript for high-quality PDF optimization.
      </p>
      <Link href="/" className="text-primary-600 font-semibold hover:underline">
        Go back to Home
      </Link>
    </div>
  );
}
