import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer | FileMagic",
  description: "General disclaimer regarding the use of FileMagic tools, accuracy of conversions, and limitation of liability.",
};

export default function DisclaimerPage() {
  return (
    <div className="py-12 px-4 max-w-4xl mx-auto">
      <div className="prose dark:prose-invert max-w-none">
        <h1 className="text-4xl font-bold mb-8">Disclaimer</h1>
        
        <p className="text-lg mb-6">
          The information and tools provided by FileMagic are for general informational and utility purposes only. By accessing and using this website, you acknowledge and agree to the terms of this disclaimer.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">No Warranties</h2>
        <p>
          FileMagic provides its file conversion services on an &quot;as is&quot; and &quot;as available&quot; basis. While we strive to provide high-quality results, we make no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability of the website or the information, products, services, or related graphics contained on the website for any purpose.
        </p>
        <p>
          We do not warrant that the conversion results will be 100% accurate, that the service will be uninterrupted or error-free, or that any defects in the service will be corrected. File format specifications can be complex and vary significantly between different software versions; therefore, some formatting nuances may be lost during the conversion process.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Limitation of Liability</h2>
        <p>
          In no event will FileMagic or its maintainers, its owners, developers, or affiliates be liable for any loss or damage, including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website.
        </p>
        <p>
          You are solely responsible for the files you upload and the use of the converted files. It is your responsibility to check the output of any conversion for errors, omissions, or formatting issues before using the file for any critical, professional, legal, or financial purpose.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">User Responsibility</h2>
        <p>
          FileMagic is a tool designed to assist with document management. It is not a substitute for professional document preparation or legal advice. Users are encouraged to:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Maintain original copies of all files uploaded to the service.</li>
          <li>Review converted documents thoroughly, especially if they contain complex tables, mathematical formulas, or specific font requirements.</li>
          <li>Ensure they have the legal right to upload and convert the documents they process through our service.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">External Links</h2>
        <p>
          Through this website, you may be able to link to other websites which are not under the control of FileMagic. We have no control over the nature, content, and availability of those sites. The inclusion of any links does not necessarily imply a recommendation or endorse the views expressed within them.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Service Availability</h2>
        <p>
          Every effort is made to keep the website up and running smoothly. However, FileMagic takes no responsibility for, and will not be liable for, the website being temporarily unavailable due to technical issues beyond our control, including server maintenance, hosting provider outages, or internet connectivity problems.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Copyright Notice</h2>
        <p>
          FileMagic respects intellectual property rights. Users are prohibited from using our service to convert material that infringes upon the copyrights or other intellectual property rights of others. We reserve the right to terminate access to our service for users who violate these terms.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Governing Law</h2>
        <p>
          This disclaimer and your use of the website shall be governed by and construed in accordance with the laws of the jurisdiction in which the website operator resides, without regard to its conflict of law principles.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Changes to This Disclaimer</h2>
        <p>
          We reserve the right to update or change this disclaimer at any time without prior notice. Your continued use of the website after any such changes constitutes your acceptance of the new disclaimer.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Contact Information</h2>
        <p>
          If you have any questions about this disclaimer, please contact us at <strong>newfrost77r1@gmail.com</strong>.
        </p>

        <p className="mt-12 text-sm text-gray-500 italic">
          Last updated: May 10, 2024
        </p>
      </div>
    </div>
  );
}
