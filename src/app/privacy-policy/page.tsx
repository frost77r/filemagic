import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | FileMagic - Your Privacy Matters",
  description: "Learn how FileMagic protects your data, handles file uploads, and uses cookies to provide a better service.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto prose dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Privacy Policy</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Last updated: May 10, 2024</p>

      <div className="space-y-8 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">1. Introduction</h2>
          <p>
            At FileMagic, we respect your privacy. This Privacy Policy explains our practices regarding the collection and use of information when you use our website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">2. Information We Collect</h2>
          <p>
            We aim to collect minimal information:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Usage Data:</strong> We may use statistics tools (such as Google Analytics) to collect non-personal information about site interactions, such as browser type and pages visited, to help us improve the service.</li>
            <li><strong>Contact Information:</strong> If you contact us via email, we receive your email address and the content of your message.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">3. Local File Processing</h2>
          <p>
            We aim to handle files in a privacy-conscious way for supported browser-based tools.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>In-Browser Processing:</strong> Core tools on FileMagic are designed to process files <strong>locally in your browser</strong> using JavaScript. For supported local tools, files are not intentionally uploaded to our server for processing.</li>
            <li><strong>No File Access:</strong> Because files are processed locally, we do not have access to, cannot read, and do not store the content of your documents.</li>
            <li><strong>Ownership:</strong> You retain full ownership and copyright of all files you process.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">4. Data Retention</h2>
          <p>
            Since we do not operate a file-processing server for our core tools, we do not retain your document data. Any temporary data generated during the browser session is cleared when you close the tab or refresh the page.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">5. Cookies and Local Storage</h2>
          <p>
            We use technologies like cookies and local storage:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Local Storage:</strong> Used to track basic usage preferences on your device.</li>
            <li><strong>Cookies:</strong> Small files that help us understand site traffic and provide essential functionality.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">6. Google AdSense and Advertising</h2>
          <p>
            We may use third-party advertising companies, including Google AdSense, to serve ads. These companies may use cookies to serve ads based on your prior visits to this or other websites.
          </p>
          <p className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
            <strong>Google AdSense:</strong> Google, as a third-party vendor, uses cookies to serve ads on this site. Google&apos;s use of advertising cookies enables it and its partners to serve ads to users based on their visits to this and other sites on the Internet.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">7. Personalized Ads and Choices</h2>
          <p>
            Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Google Ads Settings</a>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">8. Security</h2>
          <p>
            While we leverage local browser processing to maximize privacy, please be aware that no method of electronic interaction is 100% secure. We encourage users to maintain secure local environments.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">9. Contact</h2>
          <p>
            For questions about this policy, contact us at <strong>newfrost77r1@gmail.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
