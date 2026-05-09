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
            At FileMagic, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your information when you use our website and services. By using FileMagic, you agree to the practices described in this policy.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">2. Information We Collect</h2>
          <p>
            We collect minimal information necessary to provide and improve our services:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Usage Data:</strong> We may collect non-personal information about how you interact with our site, such as browser type, device type, and pages visited.</li>
            <li><strong>Contact Information:</strong> If you contact us directly via email, we receive your email address and any other information you choose to provide.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">3. Uploaded Files and File Processing</h2>
          <p>
            Your files are processed solely for the purpose of performing the requested conversion.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Processing:</strong> Some tools process files directly in your browser (client-side), while others require uploading to our secure servers (server-side).</li>
            <li><strong>No Inspection:</strong> We do not open, read, or inspect the content of your files. The processing is entirely automated.</li>
            <li><strong>No Ownership:</strong> You retain full ownership and copyright of all files you upload. We do not claim any rights to your content.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">4. Temporary File Storage and Deletion</h2>
          <p>
            For tools that require server-side processing, files are stored temporarily on our secure servers.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Purge Policy:</strong> All original and converted files are automatically and permanently deleted from our servers within 1-2 hours of the conversion.</li>
            <li><strong>No Backups:</strong> We do not maintain any backups of your files. Once deleted, they cannot be recovered.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">5. Cookies and Local Storage</h2>
          <p>
            We use cookies and local storage to enhance your experience:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Local Storage:</strong> We use browser local storage to track daily usage limits and remember your preferences. This data remains on your device.</li>
            <li><strong>Cookies:</strong> Small data files stored on your device that help us understand site traffic and provide essential functionality.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">6. Google AdSense and Third-Party Advertising</h2>
          <p>
            We use third-party advertising companies to serve ads when you visit our website. These companies may use information (not including your name, address, email address, or telephone number) about your visits to this and other websites in order to provide advertisements about goods and services of interest to you.
          </p>
          <p className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800">
            <strong>Important:</strong> Google, as a third-party vendor, uses cookies to serve ads on your site. Google&apos;s use of advertising cookies enables it and its partners to serve ads to your users based on their visit to your sites and/or other sites on the Internet.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">7. Personalized Ads and User Choices</h2>
          <p>
            Users may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">Google Ads Settings</a>. Alternatively, you can opt out of a third-party vendor&apos;s use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-primary-600 hover:underline">www.aboutads.info</a>.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">8. Analytics</h2>
          <p>
            We do not currently use third-party analytics services like Google Analytics. If we choose to implement such services in the future, this policy will be updated to reflect those changes.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">9. Security</h2>
          <p>
            We use commercially acceptable security measures to protect your information and files. However, please be aware that no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">10. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at <strong>support@filemagic.eu.cc</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
