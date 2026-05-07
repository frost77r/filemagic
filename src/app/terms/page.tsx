import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | FileMagic",
  description: "Terms of Service for FileMagic.",
};

export default function TermsPage() {
  return (
    <div className="py-12 px-4 max-w-3xl mx-auto prose dark:prose-invert">
      <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
      <p className="mb-4">Last updated: {new Date().toLocaleDateString()}</p>
      <div className="space-y-6 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">1. Acceptance of Terms</h2>
          <p>By using FileMagic, you agree to these Terms of Service. If you disagree with any part of the terms, you may not access the service.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">2. Use License</h2>
          <p>We grant you a personal, non-exclusive, non-transferable license to use FileMagic for file conversion purposes. Free tier users are limited to 3 conversions per day.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">3. User Content</h2>
          <p>You retain all rights to your files. By uploading files, you grant us a temporary license to process them solely for the purpose of providing the conversion service. We do not inspect or use your files for any other purpose.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">4. Disclaimer</h2>
          <p>The materials on FileMagic are provided on an &apos;as is&apos; basis. FileMagic makes no warranties, expressed or implied, and hereby disclaims all other warranties.</p>
        </section>
      </div>
    </div>
  );
}
