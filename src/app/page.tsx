import Link from "next/link";
import { FileStack, Scissors, FileText, Image as ImageIcon, Lock, ShieldCheck, Zap, ArrowRight, CheckCircle2, HelpCircle } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full py-16 md:py-24 px-4 bg-gradient-to-b from-white to-gray-50 dark:from-gray-950 dark:to-gray-900">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
            FileMagic: Professional PDF & Document Tools
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
            Experience the magic of seamless file conversion. Free, secure, and designed for your privacy.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/jpg-to-pdf" className="glass-panel hover:border-primary-400 transition-all hover:scale-105 rounded-3xl p-8 flex flex-col items-center w-48 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 bg-purple-50 dark:bg-purple-900/20 rounded-2xl flex items-center justify-center mb-4">
                <ImageIcon className="w-10 h-10 text-purple-500" />
              </div>
              <span className="font-bold text-lg">JPG to PDF</span>
              <span className="text-xs text-gray-500 mt-2 text-center">Convert images to high-quality PDFs</span>
            </Link>
            <Link href="/word-to-pdf" className="glass-panel hover:border-primary-400 transition-all hover:scale-105 rounded-3xl p-8 flex flex-col items-center w-48 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center mb-4">
                <FileText className="w-10 h-10 text-blue-500" />
              </div>
              <span className="font-bold text-lg text-center leading-tight">Office to PDF</span>
              <span className="text-xs text-gray-500 mt-2 text-center">Word, Excel & more to PDF</span>
            </Link>
            <Link href="/pdf-merge" className="glass-panel hover:border-primary-400 transition-all hover:scale-105 rounded-3xl p-8 flex flex-col items-center w-48 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 bg-orange-50 dark:bg-orange-900/20 rounded-2xl flex items-center justify-center mb-4">
                <FileStack className="w-10 h-10 text-orange-500" />
              </div>
              <span className="font-bold text-lg">Merge PDF</span>
              <span className="text-xs text-gray-500 mt-2 text-center">Combine multiple PDFs into one</span>
            </Link>
            <Link href="/pdf-split" className="glass-panel hover:border-primary-400 transition-all hover:scale-105 rounded-3xl p-8 flex flex-col items-center w-48 text-gray-800 dark:text-gray-100 shadow-sm hover:shadow-xl border border-gray-100 dark:border-gray-800">
              <div className="w-16 h-16 bg-red-50 dark:bg-red-900/20 rounded-2xl flex items-center justify-center mb-4">
                <Scissors className="w-10 h-10 text-red-500" />
              </div>
              <span className="font-bold text-lg">Split PDF</span>
              <span className="text-xs text-gray-500 mt-2 text-center">Extract pages or split documents</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Features */}
      <section className="w-full py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-950 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="w-14 h-14 bg-green-50 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6 text-green-600">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Privacy Oriented</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              We process files using modern security standards. For server-side tools, your documents are handled in temporary environments and removed after processing.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-950 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="w-14 h-14 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-6 text-blue-600">
              <Zap className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">Lightning Fast</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              Our optimized conversion engines ensure you spend less time waiting and more time working. Most conversions take only a few seconds.
            </p>
          </div>
          <div className="flex flex-col items-center text-center p-8 bg-white dark:bg-gray-950 rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm">
            <div className="w-14 h-14 bg-purple-50 dark:bg-purple-900/20 rounded-full flex items-center justify-center mb-6 text-purple-600">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-3">SSL Secured</h3>
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              All file transfers are protected by 256-bit SSL encryption, ensuring your data remains private between your device and our server.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Article */}
      <section className="w-full py-20 px-4 bg-gray-50 dark:bg-gray-900/50">
        <div className="max-w-4xl mx-auto">
          <div className="prose dark:prose-invert max-w-none">
            <h2 className="text-3xl font-bold mb-8 text-center">Your All-in-One Online Document Utility</h2>
            <p>
              In today&apos;s fast-paced digital world, the ability to quickly and reliably manage document formats is essential. FileMagic was created with a single vision: to provide a powerful, easy-to-use suite of online tools that take the hassle out of file management. Whether you need to convert a stack of photos into a professional PDF, combine multiple reports into a single document, or extract specific pages from a large file, our platform is designed to handle your needs with precision and care.
            </p>

            <h3 className="text-2xl font-bold mt-10 mb-4">Why Use FileMagic for Your Document Needs?</h3>
            <p>
              Unlike complex software that requires expensive subscriptions and heavy installations, FileMagic lives entirely in your browser. Our tools are optimized for performance, meaning you get professional-grade results without the overhead. We support a wide range of use cases:
            </p>
            <ul className="grid md:grid-cols-2 gap-4 list-none pl-0">
              <li className="flex items-start gap-2 bg-white dark:bg-gray-950 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                <span><strong>Students:</strong> Quickly convert lecture notes, photos of textbooks, and assignments into organized PDF files for submission.</span>
              </li>
              <li className="flex items-start gap-2 bg-white dark:bg-gray-950 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                <span><strong>Professionals:</strong> Merge multiple reports, split large contracts, and convert Office documents into universally readable PDFs.</span>
              </li>
              <li className="flex items-start gap-2 bg-white dark:bg-gray-950 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                <span><strong>Creative Freelancers:</strong> Package portfolios and design drafts into clean, high-quality PDF presentations for clients.</span>
              </li>
              <li className="flex items-start gap-2 bg-white dark:bg-gray-950 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CheckCircle2 className="w-5 h-5 text-primary-600 mt-1 flex-shrink-0" />
                <span><strong>Everyday Users:</strong> Manage personal documents, scanned receipts, and ID photos with ease and security.</span>
              </li>
            </ul>

            <h3 className="text-2xl font-bold mt-12 mb-4">Our Commitment to Security and Privacy</h3>
            <p>
              We understand that the files you process are often sensitive. That&apos;s why security isn&apos;t an afterthought at FileMagic—it&apos;s a core feature. We utilize 256-bit SSL encryption for all data transfers. For tools that require server-side processing, files are processed only for the requested conversion and temporary files are removed after processing whenever server-side conversion is required. We do not store your data long-term, we do not sell your information, and we do not look at your files.
            </p>
            <p>
              To keep our service free and accessible for everyone, we partner with trusted advertisers like Google AdSense. These partnerships allow us to maintain our servers and continue developing new tools without charging our users. We strive to keep these ads non-intrusive and relevant to your needs.
            </p>

            <h3 className="text-2xl font-bold mt-12 mb-4">The Future of FileMagic</h3>
            <p>
              We are constantly evolving. Our roadmap includes expanding our support for more file formats, improving our mobile experience, and developing even more efficient ways to handle large documents. Our goal is to become your primary destination for all things document management. Every update we make is driven by user feedback and the desire to make the web a more useful place for everyone.
            </p>
          </div>
          
          <div className="mt-16 flex justify-center">
            <Link href="/about" className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg hover:shadow-primary-500/25">
              Learn More About Our Mission <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="w-full py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center flex items-center justify-center gap-3">
            <HelpCircle className="w-8 h-8 text-primary-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">Is FileMagic really free to use?</h3>
              <p className="text-gray-600 dark:text-gray-400">Yes! Our core tools are free for everyone to use. We support our server costs through non-intrusive advertisements, allowing us to provide high-quality service without charging a subscription fee.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">How long are my files stored on your servers?</h3>
              <p className="text-gray-600 dark:text-gray-400">For tools requiring server-side processing, files are stored temporarily and are typically deleted automatically within 1 to 2 hours after your session ends. We do not keep permanent backups of your documents.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">Are there any file size limits?</h3>
              <p className="text-gray-600 dark:text-gray-400">To maintain optimal performance for all users, we currently have a file size limit of 10MB per upload. This covers the vast majority of standard documents and images.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">Do I need to register an account?</h3>
              <p className="text-gray-600 dark:text-gray-400">No registration is required. We believe in a &quot;no-friction&quot; experience—you can start using our tools immediately without giving us your email address or personal details.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">Which browsers are supported?</h3>
              <p className="text-gray-600 dark:text-gray-400">FileMagic works on all modern web browsers, including Chrome, Firefox, Safari, and Edge. Our site is also fully responsive and works great on mobile devices and tablets.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">Is the conversion quality good?</h3>
              <p className="text-gray-600 dark:text-gray-400">Absolutely. We use industry-standard libraries to ensure that your conversions maintain original formatting, font clarity, and image quality as much as possible.</p>
            </div>
            <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
              <h3 className="font-bold text-lg mb-2">How can I contact support?</h3>
              <p className="text-gray-600 dark:text-gray-400">If you encounter any issues or have questions, you can reach out to us at <strong>support@filemagic.eu.cc</strong>. We usually respond within 24-48 hours.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
