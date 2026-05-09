import { Metadata } from "next";
import { Mail, HelpCircle, MessageSquare, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | FileMagic - We're Here to Help",
  description: "Get in touch with the FileMagic team for support, bug reports, or feature suggestions.",
};

export default function ContactPage() {
  return (
    <div className="py-12 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
          Have questions, feedback, or need assistance? We value your input and are here to help you get the most out of FileMagic.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-2xl font-bold mb-6">Ways to Reach Us</h2>
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-primary-50 dark:bg-primary-900/20 rounded-xl flex items-center justify-center flex-shrink-0 text-primary-600">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Email Support</h3>
                <p className="text-primary-600 font-medium mb-1">support@filemagic.eu.cc</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  For all technical support, business inquiries, or general questions, please reach out via email.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-xl flex items-center justify-center flex-shrink-0 text-blue-600">
                <MessageSquare className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Feedback & Suggestions</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  We are constantly improving! If you have a feature request or a suggestion to make our tools better, we&apos;d love to hear it.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center justify-center flex-shrink-0 text-green-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white text-lg">Privacy Inquiries</h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm">
                  Questions about how we handle your data? Check our Privacy Policy or email us directly for clarification.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-gray-950 p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <h2 className="text-2xl font-bold mb-6">Send a Message</h2>
          <form className="space-y-4">
            <div className="p-4 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-200 rounded-xl text-sm mb-4 border border-amber-100 dark:border-amber-800">
              <strong>Note:</strong> This form is currently for display only. To ensure we receive your message, please email us directly at the address provided.
            </div>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
              <input type="text" id="name" disabled className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl outline-none cursor-not-allowed" placeholder="Your name" />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email</label>
              <input type="email" id="email" disabled className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl outline-none cursor-not-allowed" placeholder="your@email.com" />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Message</label>
              <textarea id="message" rows={4} disabled className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl outline-none cursor-not-allowed" placeholder="How can we help you?"></textarea>
            </div>
            <button type="button" disabled className="w-full bg-gray-200 dark:bg-gray-800 text-gray-500 dark:text-gray-400 font-semibold py-3 px-4 rounded-xl cursor-not-allowed">
              Form Disabled (Email Us Instead)
            </button>
          </form>
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-8 text-center flex items-center justify-center gap-2">
          <HelpCircle className="w-8 h-8 text-primary-600" />
          Common Questions
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-2">What is the average response time?</h3>
            <p className="text-gray-600 dark:text-gray-400">
              We typically respond to all inquiries within 24-48 hours during business days. Complex technical issues may take slightly longer to investigate.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-2">How do I report a bug?</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Please email us with a description of the issue, the tool you were using, and the file type. Screenshots or error messages are extremely helpful!
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-2">Is there a limit on file sizes?</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Currently, we support files up to 10MB for free users. This helps us maintain speed and stability for everyone using the service.
            </p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h3 className="font-bold text-lg mb-2">Can I request a custom tool?</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Absolutely! We love hearing what tools our users need. Send us your ideas, and they might just make it onto our roadmap.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
