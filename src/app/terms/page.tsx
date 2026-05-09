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
            By accessing or using FileMagic, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">2. Permitted Use</h2>
          <p>
            FileMagic provides a suite of tools for file conversion, merging, and splitting. You are granted a non-exclusive, non-transferable, revocable license to use the service for personal or professional use, subject to the limitations of your current tier (e.g., daily conversion limits).
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">3. Prohibited Files and Content</h2>
          <p>
            You are strictly prohibited from using FileMagic to process any files that contain:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Illegal material or content that violates any local, state, or international laws.</li>
            <li>Malware, viruses, ransomware, or any other malicious code.</li>
            <li>Child sexual abuse material (CSAM) or any form of illegal pornography.</li>
            <li>Content that promotes violence, hate speech, or discrimination.</li>
            <li>Copyrighted material that you do not have the legal right to possess or convert.</li>
            <li>Data related to gambling, fraud, or phishing schemes.</li>
            <li>Confidential or proprietary information that you are not authorized to share.</li>
          </ul>
          <p className="mt-4">
            We reserve the right to block access or report any suspicious activity to the appropriate authorities if we become aware of any violations of these prohibitions.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">4. Copyright and User Responsibility</h2>
          <p>
            You retain all rights to the files you upload. By using our service, you represent and warrant that you have all necessary rights and permissions to upload and convert the files. You are solely responsible for any copyright infringement or legal issues arising from the files you process through FileMagic.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">5. File Processing Disclaimer</h2>
          <p>
            While we strive for the highest quality, we do not guarantee that the conversion results will be 100% accurate or that the formatting will be perfectly preserved. You should always verify the output of any conversion before using it for critical purposes.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">6. Service Availability</h2>
          <p>
            We aim to provide a reliable service but do not guarantee that FileMagic will always be available or uninterrupted. We may perform maintenance, updates, or experience technical issues that temporarily limit access to the site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">7. Limitation of Liability</h2>
          <p>
            In no event shall FileMagic or its affiliates be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on FileMagic, even if we have been notified of the possibility of such damage.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">8. Changes to Terms</h2>
          <p>
            FileMagic may revise these Terms of Service at any time without notice. By using this website, you are agreeing to be bound by the then-current version of these Terms of Service.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">9. Contact</h2>
          <p>
            If you have any questions regarding these Terms of Service, please contact us at <strong>support@filemagic.eu.cc</strong>.
          </p>
        </section>
      </div>
    </div>
  );
}
