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
          FileMagic is an independent online file conversion and PDF utility project. It is designed to provide accessible document tools while respecting user privacy.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Our Mission</h2>
        <p>
          Our mission is simple: to offer a clean, high-quality suite of document tools that run in your web browser. We believe that you shouldn&apos;t have to sacrifice your privacy or install heavy software just to perform basic file tasks.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">In-Browser Processing</h2>
        <p>
          Most of our processing happens <strong>locally on your device</strong> using modern browser technologies. This approach helps minimize the need to upload your files to a server, keeping your data under your control.
        </p>
        
        <h2 className="text-2xl font-bold mt-10 mb-4">Why FileMagic?</h2>
        <p>
          We focus on three main areas: <strong>Simplicity, Privacy, and Efficiency.</strong>
        </p>
        
        <h3 className="text-xl font-bold mt-6 mb-2">1. No Accounts, No Friction</h3>
        <p>
          You don&apos;t need to register or provide an email address to use our tools. We provide a &quot;just works&quot; experience with zero barriers to entry.
        </p>

        <h3 className="text-xl font-bold mt-6 mb-2">2. Local Privacy</h3>
        <p>
          Because processing is performed in-browser for our primary tools, we minimize access to your content. We prioritize your privacy and do not store your files on our infrastructure for these tools.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">The Story Behind FileMagic</h2>
        <p>
          FileMagic was started as an independent effort to create a transparent utility website. We aim to demonstrate that many document tasks can and should be handled locally whenever possible.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Support and Development</h2>
        <p>
          FileMagic may display non-intrusive advertisements or sponsorships to support hosting and ongoing development. These allow us to keep the tools free for everyone.
        </p>

        <div className="mt-12 p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800">
          <h3 className="text-xl font-bold mb-2">Contact Information</h3>
          <p className="mb-0">
            If you have any questions or feedback, please visit our <a href="/contact" className="text-blue-600 hover:underline">Contact Page</a> or send an email to <strong>newfrost77r1@gmail.com</strong>.
          </p>
        </div>
      </div>
    </div>
  );
}
