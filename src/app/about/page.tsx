import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | FileMagic - Your Trusted File Conversion Partner",
  description: "Learn more about FileMagic, our mission to provide free, secure, and high-quality online file conversion tools for everyone.",
};

export default function AboutPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="prose dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">About FileMagic</h1>
        
        <p className="text-lg mb-6">
          Welcome to FileMagic, a dedicated platform designed to simplify your digital life through powerful, accessible, and secure file conversion tools. In an era where digital documents are the backbone of communication, business, and education, the ability to seamlessly transition between file formats is more than just a convenience—it&apos;s a necessity.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Our Mission</h2>
        <p>
          At FileMagic, our mission is straightforward: to provide a high-quality, free-to-use suite of online tools that empower users to manage their documents without the need for expensive software or complex installations. We believe that technology should be an enabler, not a barrier. Whether you are a student trying to submit an assignment in the correct format, a professional preparing a report, or someone simply looking to organize personal photos into a PDF, FileMagic is here to help.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Why FileMagic?</h2>
        <p>
          The internet is full of file conversion services, so why choose us? We built FileMagic with three core pillars in mind: <strong>Simplicity, Privacy, and Performance.</strong>
        </p>
        
        <h3 className="text-xl font-bold mt-6 mb-2">1. Simplicity by Design</h3>
        <p>
          We know that your time is valuable. That&apos;s why we&apos;ve designed our interface to be as intuitive as possible. There are no convoluted menus, no mandatory registrations, and no unnecessary steps. You simply upload your file, choose your desired output, and let our &quot;magic&quot; do the rest. Our goal is to make the conversion process take only a few seconds of your time.
        </p>

        <h3 className="text-xl font-bold mt-6 mb-2">2. Privacy and Security First</h3>
        <p>
          We understand that the documents you convert often contain sensitive information. Unlike many other free services that may profit from your data, FileMagic is committed to absolute transparency and security. When you use our tools, your files are processed through secure channels. For tools that require server-side processing, files are stored temporarily and automatically deleted shortly after the task is completed. We do not peek at your content, and we certainly do not sell it to third parties.
        </p>

        <h3 className="text-xl font-bold mt-6 mb-2">3. High-Quality Performance</h3>
        <p>
          A fast conversion is useless if the quality is poor. We use advanced libraries and optimized server-side logic to ensure that your PDFs look exactly like your original documents, your images remain crisp, and your merged files maintain their structural integrity. We are constantly updating our conversion engines to support the latest standards and provide the best possible results.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Our Story</h2>
        <p>
          FileMagic started as a small personal project born out of frustration with existing tools that were either too expensive, filled with intrusive ads, or required intrusive personal data just to convert a single file. We saw an opportunity to create something better—a clean, honest, and efficient utility that serves the public good.
        </p>
        <p>
          Over time, what began as a simple JPG to PDF converter has grown into a growing ecosystem of tools, including PDF merging, splitting, and Office document processing. We are a small team of passionate developers and designers who believe in the power of the open web. We are not a massive corporation; we are enthusiasts who want to build tools that we use ourselves every day.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Commitment to Free Access</h2>
        <p>
          One of our most important commitments is keeping FileMagic free. We believe that basic document utility tools should be available to everyone, regardless of their budget. To support the costs of our servers and ongoing development, we may display a limited number of advertisements through partners like Google AdSense. We strive to ensure these ads are non-intrusive and do not interfere with your user experience. Our priority remains the quality of our tools and the satisfaction of our users.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">User-Centric Growth</h2>
        <p>
          The roadmap for FileMagic is guided by you, our users. We are constantly listening to feedback and looking for ways to improve. Whether it&apos;s adding support for new file formats, improving the speed of our OCR engines, or refining our mobile experience, every update we make is aimed at making FileMagic more useful for you.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">A Note on Trust</h2>
        <p>
          Building trust on the internet is difficult, and we take it seriously. We don&apos;t make over-the-top promises. We don&apos;t claim to be &quot;100% hack-proof&quot; because no system is. Instead, we offer clear, honest information about how we handle your data. We invite you to read our Privacy Policy and Terms of Service to understand our operations fully.
        </p>
        <p>
          If you ever have a question, a bug report, or a suggestion for a new feature, our doors are always open. You can reach out to us through our contact page, and we will do our best to get back to you as soon as possible.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Join Us on Our Journey</h2>
        <p>
          Every time you use FileMagic, you are helping us grow and improve. We are grateful for your support and for choosing us for your document needs. We hope that our tools save you time, reduce your stress, and help you achieve your goals, whatever they may be.
        </p>
        <p>
          Thank you for choosing FileMagic. Let&apos;s make document management simple again.
        </p>
        
        <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800">
          <h3 className="text-xl font-bold mb-2">Contact Information</h3>
          <p className="mb-0">
            If you need to reach us, please visit our <a href="/contact" className="text-blue-600 hover:underline">Contact Page</a> or send us an email at <strong>support@filemagic.eu.cc</strong>. We value your feedback and look forward to hearing from you.
          </p>
        </div>
      </div>
    </div>
  );
}
