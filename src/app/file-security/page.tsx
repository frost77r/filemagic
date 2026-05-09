import { Metadata } from "next";

export const metadata: Metadata = {
  title: "File Security & Privacy | FileMagic",
  description: "Understand how FileMagic handles your files, our commitment to privacy, and the security measures we take during file conversion.",
};

export default function FileSecurityPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="prose dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">File Security & Privacy</h1>
        
        <div className="p-6 bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 rounded-2xl border border-red-100 dark:border-red-800 mb-8">
          <strong>Notice:</strong> While our tools process files locally, users should avoid uploading highly sensitive, confidential, or legally restricted documents to any online platform.
        </div>

        <p className="text-lg mb-6">
          At FileMagic, our security model is based on <strong>Client-Side Privacy</strong>. This means we leverage your browser&apos;s capabilities to handle files without them ever reaching our infrastructure.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">How Your Files Are Handled</h2>
        
        <h3 className="text-xl font-bold mt-6 mb-2">1. Local Processing (In-Browser)</h3>
        <p>
          Our core tools (such as JPG to PDF, Merge PDF, and Page Extraction) are designed to work within your web browser using modern browser technologies. 
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Minimizing Uploads:</strong> Your document data is processed on your device. For these tools, files are not intentionally sent to a remote server for conversion.</li>
          <li><strong>Data Privacy:</strong> By utilizing local processing, we minimize the need to access or store your documents on our infrastructure.</li>
        </ul>

        <h3 className="text-xl font-bold mt-6 mb-2">2. Future Tools</h3>
        <p>
          For complex tasks that may require specialized software, we are working on local implementations. If a tool requires server interaction in the future, it will be clearly explained on the tool page. Currently, we prioritize local-only solutions.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">No Absolute Guarantees</h2>
        <p>
          While browser-based processing significantly reduces privacy risks, please remember that no electronic interaction is entirely immune to all threats. Your local device security (e.g., malware on your computer) still plays a role in your overall data safety.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Third-Party Services</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Advertisements:</strong> FileMagic may display non-intrusive advertisements or sponsorships to support hosting and ongoing development. Third-party providers may use cookies, but they do not have access to the documents you are processing locally in your browser.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">Contact Us</h2>
        <p>
          If you have questions about our security model, please contact us at <strong>newfrost77r1@gmail.com</strong>.
        </p>
        
        <p className="mt-12 text-sm text-gray-500 italic">
          Last updated: May 10, 2024
        </p>
      </div>
    </div>
  );
}
