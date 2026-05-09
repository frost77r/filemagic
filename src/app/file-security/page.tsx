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
        
        <p className="text-lg mb-6">
          At FileMagic, we understand that the files you upload often contain sensitive, private, or proprietary information. Whether it&apos;s a personal photo, a business contract, or an academic paper, your data belongs to you. This page explains in detail how we handle your files, the security measures we have in place, and our commitment to your privacy.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">How File Processing Works</h2>
        <p>
          Depending on the tool you use, FileMagic employs two primary methods of file processing: <strong>Client-Side Processing</strong> and <strong>Server-Side Processing</strong>.
        </p>
        
        <h3 className="text-xl font-bold mt-6 mb-2">1. Client-Side Processing (In-Browser)</h3>
        <p>
          Whenever possible, we design our tools to work directly within your web browser. In these cases, your files never actually leave your computer. The &quot;magic&quot; happens locally on your device using JavaScript. This is the gold standard for privacy, as no data is ever uploaded to our servers. Tools like our PDF splitter (for certain operations) and local image previews operate this way.
        </p>

        <h3 className="text-xl font-bold mt-6 mb-2">2. Server-Side Processing</h3>
        <p>
          Some complex conversions, such as converting a Word document to a PDF or merging multiple large PDF files, require specialized software and high-performance computing power that isn&apos;t always available in a standard browser environment. For these tools, your files are uploaded to our secure servers for processing.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Our Security Protocol for Uploads</h2>
        <p>
          For tools that require server-side processing, we follow a strict protocol to ensure your data remains as secure as possible during its brief stay with us:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Encrypted Transfer:</strong> All files uploaded to and downloaded from FileMagic are transmitted using 256-bit SSL (Secure Sockets Layer) encryption. This creates a secure tunnel between your browser and our servers, preventing &quot;man-in-the-middle&quot; attacks.</li>
          <li><strong>Temporary Storage:</strong> Uploaded files are stored in a temporary, isolated directory on our server. They are not indexed by search engines and are not accessible via public URLs.</li>
          <li><strong>No Manual Access:</strong> Our system is fully automated. No FileMagic staff member or third-party technician has the authorization or the means to view the content of the files you upload. We do not peek, read, or copy your data.</li>
          <li><strong>Automatic Deletion:</strong> This is our most critical security feature. We do not keep your files. Once the conversion process is finished and you have had a chance to download the result, our system is programmed to delete both the original and the converted files. Typically, all temporary files are purged within 1 to 2 hours of upload.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">Data We DO NOT Collect</h2>
        <p>
          Transparency is key to trust. We want you to know exactly what we don&apos;t do:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>No Data Harvesting:</strong> We do not extract data from your documents to build profiles, sell to advertisers, or train AI models. Your content remains yours.</li>
          <li><strong>No Persistent Backups:</strong> Because we delete files so quickly, we do not have backups. If you lose your converted file after it has been deleted from our server, you will need to re-convert it. This is a deliberate choice to prioritize security over convenience.</li>
          <li><strong>No File Sharing:</strong> We never share, trade, or sell your files or the information within them to any third party, government agency, or marketing firm.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">Third-Party Services</h2>
        <p>
          To keep our service free, we partner with third-party providers for specific functions:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Google AdSense:</strong> We use Google AdSense to serve advertisements. While Google may use cookies to serve ads based on your interests, they do not have access to the files you upload for conversion.</li>
          <li><strong>Hosting Providers:</strong> Our servers are hosted by reputable, industry-standard cloud providers who maintain high physical and digital security standards at their data centers.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">User Responsibility</h2>
        <p>
          While we take significant measures to protect your data, security is a shared responsibility. We recommend the following:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Avoid Sensitive Information:</strong> For extremely sensitive documents (e.g., state secrets, highly confidential medical records, or unencrypted passwords), we recommend using offline, air-gapped tools rather than any online service, including ours.</li>
          <li><strong>Use Private Connections:</strong> Avoid using our service on public, unsecured Wi-Fi networks (like those in coffee shops or airports) without a VPN, as these networks are more vulnerable to interception.</li>
          <li><strong>Protect Your Downloads:</strong> Once you download your converted file, ensure it is stored securely on your own device.</li>
        </ul>

        <h2 className="text-2xl font-bold mt-10 mb-4">No Absolute Guarantees</h2>
        <p>
          In the interest of honesty, we must state that no method of transmission over the internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your files, we cannot guarantee their absolute security. By using FileMagic, you acknowledge and accept the inherent risks of uploading data to an online platform.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Changes to Our Security Policy</h2>
        <p>
          As technology evolves, so do our security practices. We may update this page from time to time to reflect new measures or changes in our workflow. We encourage you to review this page periodically to stay informed about how we are protecting your information.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Contact Us</h2>
        <p>
          If you have any specific questions about our security infrastructure or how your files are handled, please do not hesitate to contact our security team at <strong>support@filemagic.eu.cc</strong>. We are committed to providing you with the peace of mind you need to use our tools with confidence.
        </p>
        
        <p className="mt-12 text-sm text-gray-500 italic">
          Last updated: May 10, 2024
        </p>
      </div>
    </div>
  );
}
