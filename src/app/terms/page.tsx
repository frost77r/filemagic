import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | FileMagic - Terms and Conditions",
  description: "Read the Terms of Service for FileMagic to understand your rights and responsibilities when using our file conversion tools.",
};

export default function TermsPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto prose dark:prose-invert max-w-none">
      <h1 className="text-4xl font-bold mb-6">Terms of Service</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-8">Last updated: May 10, 2024</p>

      <div className="space-y-8 text-gray-700 dark:text-gray-300">
        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">1. Acceptance of Terms</h2>
          <p>
            By accessing or using FileMagic, you agree to be bound by these Terms of Service. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">2. Permitted Use</h2>
          <p>
            FileMagic provides a suite of tools for document processing. You are granted a limited license to use the service for personal or professional purposes, subject to our usage limits and policies.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">3. Prohibited Content</h2>
          <p>
            You are strictly prohibited from using FileMagic to process any files that contain:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Illegal material or content that violates any local or international laws.</li>
            <li>Malware, viruses, or any other malicious code.</li>
            <li>Pirated software, cracked content, or materials that infringe on intellectual property rights.</li>
            <li>Adult or pornographic material.</li>
            <li>Content that promotes violence, hate speech, or discrimination.</li>
            <li>Data related to fraud, phishing, or gambling schemes.</li>
          </ul>
          <p className="mt-4">
            We reserve the right to terminate access for users who violate these prohibitions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">4. User Responsibility</h2>
          <p>
            You are solely responsible for the files you upload and the use of the resulting converted files. It is your responsibility to ensure you have the legal right to process the documents you upload. You should verify the accuracy of every conversion before using it for any purpose.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">5. Disclaimer of Warranties</h2>
          <p>
            FileMagic provides its services on an &quot;as is&quot; and &quot;as available&quot; basis. We do not warrant that the service will be uninterrupted, error-free, or that the conversion results will always be accurate or formatted correctly.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">6. Limitation of Liability</h2>
          <p>
            In no event shall FileMagic or its maintainers be liable for any damages arising out of the use or inability to use our services, including but not limited to loss of data or profit.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">7. Changes to Terms</h2>
          <p>
            We may revise these terms at any time without notice. Your continued use of the site constitutes acceptance of the current terms.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">8. Contact</h2>
          <p>
            If you have questions regarding these terms, contact us at <strong>newfrost77r1@gmail.com</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
