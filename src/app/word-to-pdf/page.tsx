import FileUpload from "@/components/FileUpload";
import { Metadata } from "next";
import { FileText, CheckCircle2, ShieldCheck, Zap, HelpCircle, Image as ImageIcon, FileStack, Scissors } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Word to PDF Converter - Convert Office Docs to PDF Online Free | FileMagic",
  description: "Convert Word (.docx), Excel (.xlsx), and PowerPoint (.pptx) to high-quality PDF online for free. Fast, secure, and no registration required.",
};

export default function WordToPdf() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          Office to PDF Converter
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Transform your Word, Excel, and PowerPoint documents into professional PDF files instantly. 
          High-fidelity conversion powered by LibreOffice.
        </p>
      </div>

      <div className="mb-16">
        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-200 rounded-xl border border-blue-100 dark:border-blue-800 mb-6 text-sm">
          <strong>Note:</strong> This feature may depend on server-side conversion support and may not be available in all environments.
        </div>
        <FileUpload 
          action="office-to-pdf" 
          acceptedTypes=".doc,.docx,.xls,.xlsx,.ppt,.pptx" 
          label="Supported: DOCX, XLSX, PPTX (Max TODO_MAX_FILE_SIZE)"
        />
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Professional Office to PDF Conversion</h2>
        <p>
          Sharing documents in their original Office formats can often lead to formatting issues, missing fonts, or compatibility problems. Converting your Word, Excel, or PowerPoint files to PDF is the best way to ensure that your content looks exactly as you intended, regardless of the software or device your recipient is using.
        </p>
        <p>
          FileMagic provides a robust, server-side conversion engine that utilizes the power of LibreOffice to handle complex document structures. Whether it&apos;s a detailed report with intricate tables, a spreadsheet with complex charts, or a presentation with rich graphics, our tool maintains the integrity of your work while providing a universally accessible output.
        </p>

        <h3 className="text-2xl font-bold mt-10 mb-4">How to Convert Office Documents to PDF</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Select your file:</strong> Click the upload area or drag and drop your .docx, .xlsx, or .pptx file. We also support older .doc, .xls, and .ppt formats.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Server Processing:</strong> Your file is securely uploaded to our server where our conversion engine processes it with high fidelity.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Download Result:</strong> Once the &quot;magic&quot; is done, you can instantly download your converted PDF document.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Features of our Office to PDF Tool</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <CheckCircle2 className="w-5 h-5" /> <span>Accurate Formatting</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Our engine preserves layouts, fonts, tables, and images with incredible accuracy, so your PDF looks just like your original document.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <Zap className="w-5 h-5" /> <span>Multi-Format Support</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">From Word documents and Excel spreadsheets to PowerPoint presentations, we handle all major Office formats in one place.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <ShieldCheck className="w-5 h-5" /> <span>Private and Secure</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Files are uploaded via SSL, processed in a secure environment, and automatically deleted shortly after conversion.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <FileText className="w-5 h-5" /> <span>No Software Needed</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Convert your files without needing Microsoft Office or any other software installed on your computer or mobile device.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy and Security Note</h3>
        <p>
          Because Office to PDF conversion is a complex task, it is handled on our secure servers. We prioritize your privacy above all else. Your files are encrypted during transfer and are stored only temporarily for the duration of the conversion. We automatically purge all temporary files within 1-2 hours. We do not share, store, or inspect your documents. Learn more on our <Link href="/file-security" className="text-blue-600 hover:underline">File Security</Link> page.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-4">Common Use Cases</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Sending Resumes:</strong> Ensure your resume looks perfect on any HR manager&apos;s screen by converting it from Word to PDF.</li>
          <li><strong>Sharing Business Reports:</strong> Present your Excel data and PowerPoint slides in a clean, professional PDF format.</li>
          <li><strong>Creating E-books:</strong> Convert your manuscripts or guides from Word into a universally readable E-book format.</li>
          <li><strong>Archiving Documents:</strong> Keep your important records in the long-lasting and standardized PDF format.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-blue-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">What file formats are supported?</h4>
            <p className="text-gray-600 dark:text-gray-400">We support .doc, .docx (Word), .xls, .xlsx (Excel), and .ppt, .pptx (PowerPoint). Basically, if it&apos;s a standard Office file, we can convert it.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Will my charts and tables look the same?</h4>
            <p className="text-gray-600 dark:text-gray-400">Yes, our conversion engine is designed to handle complex elements like charts, tables, and nested graphics with high precision.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a file size limit?</h4>
            <p className="text-gray-600 dark:text-gray-400">Currently, we support file uploads up to TODO_MAX_FILE_SIZE. This ensures that the conversion happens quickly and our servers remain responsive for everyone.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Do I need to pay for this service?</h4>
            <p className="text-gray-600 dark:text-gray-400">No, FileMagic Office to PDF is completely free. We use non-intrusive ads to support our operational costs.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Can I convert files on my phone?</h4>
            <p className="text-gray-600 dark:text-gray-400">Absolutely! Our website is fully responsive and works perfectly on smartphones and tablets.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 not-prose">
          <Link href="/jpg-to-pdf" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <ImageIcon className="w-6 h-6 text-purple-500" />
            <span className="font-medium">JPG to PDF</span>
          </Link>
          <Link href="/pdf-merge" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <FileStack className="w-6 h-6 text-orange-500" />
            <span className="font-medium">Merge PDF</span>
          </Link>
          <Link href="/pdf-split" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <Scissors className="w-6 h-6 text-red-500" />
            <span className="font-medium">Split PDF</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
