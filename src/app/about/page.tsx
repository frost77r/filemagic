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
          FileMagic is an independent online file conversion and PDF utility project maintained by <strong>frost</strong>. It is designed to provide accessible document tools while ensuring maximum privacy.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Our Mission</h2>
        <p>
          Our mission is simple: to offer a clean, high-quality suite of document tools that run entirely in your web browser. We believe that you shouldn&apos;t have to sacrifice your privacy or install heavy software just to perform basic file tasks.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">Pure Client-Side Processing</h2>
        <p>
          What sets FileMagic apart is our commitment to a serverless architecture for core tools. Most of our processing happens <strong>locally on your device</strong> using JavaScript. This means for supported tools, your files are never uploaded to a server, ensuring that your sensitive data stays exactly where it belongs—with you.
        </p>
        
        <h2 className="text-2xl font-bold mt-10 mb-4">Why FileMagic?</h2>
        <p>
          We focus on three main areas: <strong>Simplicity, Absolute Privacy, and Efficiency.</strong>
        </p>
        
        <h3 className="text-xl font-bold mt-6 mb-2">1. No Accounts, No Friction</h3>
        <p>
          You don&apos;t need to register or provide an email address to use our tools. We provide a &quot;just works&quot; experience with zero barriers to entry.
        </p>

        <h3 className="text-xl font-bold mt-6 mb-2">2. Local Privacy</h3>
        <p>
          Because processing is performed in-browser for our primary tools, we have no access to your content. We don&apos;t see your files, we don&apos;t store them, and we certainly don&apos;t sell them.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">The Story Behind FileMagic</h2>
        <p>
          FileMagic was started by frost as an independent effort to create a more honest and transparent utility website. Frustrated by services that claim to be &quot;private&quot; while harvesting data on their servers, frost built FileMagic to demonstrate that many document tasks can and should be handled locally.
        </p>

        <h2 className="text-2xl font-bold mt-10 mb-4">How We Stay Free</h2>
        <p>
          To support the hosting of this website and future development, we display non-intrusive advertisements via Google AdSense. These ads are the only way we monetize the site, allowing us to keep the tools free for everyone.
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
