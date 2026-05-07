import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | FileMagic",
  description: "Privacy policy for FileMagic file conversion service.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="py-12 px-4 max-w-3xl mx-auto prose dark:prose-invert">
      <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
      <p className="mb-4">Last updated: {new Date().toLocaleDateString()}</p>
      <div className="space-y-6 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">1. Information We Collect</h2>
          <p>We do not collect personal information unless you explicitly provide it (e.g., via contact forms). For file conversions, we temporarily process your files on our servers.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">2. File Security</h2>
          <p>All files uploaded to FileMagic are encrypted during transfer using SSL. We do not inspect, copy, or share your files with third parties.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">3. Auto-Deletion</h2>
          <p>Files are automatically and permanently deleted from our servers within 2 hours of processing. We do not keep backups of user files.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">4. Local Storage</h2>
          <p>We use your browser&apos;s local storage to track daily usage limits (e.g., 3 conversions per day). This data is kept on your device and not sent to our servers.</p>
        </section>
      </div>
    </div>
  );
}
