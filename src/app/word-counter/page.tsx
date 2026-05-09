"use client";

import { useState, useMemo } from "react";
import FileUpload from "@/components/FileUpload";
import { FileText, Type, ShieldCheck, Zap, HelpCircle, FileStack, Download, Globe, Info, Hash, Clock, AlignLeft, BarChart3, Trash2, FileJson } from "lucide-react";
import Link from "next/link";

export default function WordCounter() {
  const [textInput, setTextInput] = useState<string>("");

  const handleProcess = async (files: File[]) => {
    const file = files[0];
    const text = await file.text();
    setTextInput(text);
    return {
      blob: new Blob([text], { type: "text/plain" }),
      fileName: file.name,
    };
  };

  const stats = useMemo(() => {
    const text = textInput.trim();
    if (!text) {
      return {
        words: 0,
        charsWithSpaces: 0,
        charsWithoutSpaces: 0,
        sentences: 0,
        paragraphs: 0,
        readingTime: 0
      };
    }

    const words = text.split(/\s+/).filter(word => word.length > 0).length;
    const charsWithSpaces = textInput.length;
    const charsWithoutSpaces = textInput.replace(/\s/g, "").length;
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0).length;
    const paragraphs = textInput.split(/\n+/).filter(p => p.trim().length > 0).length;
    
    // Average reading speed: 200-250 words per minute
    const readingTime = Math.ceil(words / 225);

    return { words, charsWithSpaces, charsWithoutSpaces, sentences, paragraphs, readingTime };
  }, [textInput]);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
          Word Counter & Text Analyzer
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Get detailed statistics on your writing instantly. 
          Analyze words, characters, sentences, and paragraphs in real-time.
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-16">
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Type className="w-5 h-5 text-blue-500" />
              Writing Editor
            </h2>
            <button 
              onClick={() => setTextInput("")}
              className="text-red-500 hover:text-red-600 flex items-center gap-1 text-sm font-medium transition-colors"
            >
              <Trash2 className="w-4 h-4" /> Clear All
            </button>
          </div>
          <textarea
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            placeholder="Start typing or paste your content here..."
            className="w-full h-[500px] p-8 rounded-3xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-inner leading-relaxed"
          />
        </div>

        <div className="flex flex-col gap-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-blue-500" />
            Statistics
          </h2>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{stats.words}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Words</p>
            </div>
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{stats.charsWithSpaces}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Characters</p>
            </div>
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{stats.sentences}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Sentences</p>
            </div>
            <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm text-center">
              <p className="text-3xl font-bold text-blue-600 mb-1">{stats.paragraphs}</p>
              <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Paragraphs</p>
            </div>
          </div>

          <div className="bg-blue-600 text-white p-6 rounded-3xl shadow-lg shadow-blue-500/20">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6" />
              <h3 className="font-bold text-lg">Reading Time</h3>
            </div>
            <p className="text-4xl font-black mb-1">~{stats.readingTime} min</p>
            <p className="text-blue-100 text-sm">Estimated at 225 words per minute</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-lg flex items-center gap-2 mt-4">
              <Hash className="w-5 h-5 text-blue-500" />
              Detailed Breakdown
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center text-sm p-3 bg-gray-50 dark:bg-gray-900 rounded-xl">
                <span className="text-gray-500">Characters (no spaces)</span>
                <span className="font-bold">{stats.charsWithoutSpaces}</span>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-500" />
              Upload Document
            </h2>
            <FileUpload 
              onProcess={handleProcess}
              acceptedTypes=".txt" 
              label="Analyze text from .txt file"
              multiple={false}
              maxSizeMB={2}
            />
          </div>
        </div>
      </div>

      {/* Long Content Section */}
      <div className="max-w-4xl mx-auto prose dark:prose-invert">
        <h2 className="text-3xl font-bold mb-6">Master Your Writing with Precise Analysis</h2>
        <p>
          Whether you're an author crafting a novel, a student writing an essay, or a marketer creating SEO content, knowing your word count and text structure is essential. Our Word Counter is more than just a simple tallying tool; it's a comprehensive text analysis suite designed to provide deep insights into your writing patterns. By monitoring your word and character counts in real-time, you can stay within strict submission limits and ensure your content is appropriately paced for your audience.
        </p>
        <p>
          In the digital age, readability is king. Studies show that the average online reader has a limited attention span, making concise writing more effective than ever. Our tool helps you optimize your content by providing paragraph and sentence counts, allowing you to break up long walls of text that might discourage readers. With the integrated reading time estimator, you can perfectly tailor your blog posts or newsletters to fit your readers' busy schedules.
        </p>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 my-8 rounded-r-xl">
          <p className="text-sm text-blue-800 dark:text-blue-200 m-0">
            <strong>Writing Fact:</strong> Most high-converting landing pages keep their word count between 300 and 600 words. Use our analyzer to hit that "sweet spot" every time.
          </p>
        </div>

        <h3 className="text-2xl font-bold mt-10 mb-4 text-blue-600">How to Use the Word Counter</h3>
        <div className="bg-white dark:bg-gray-950 p-6 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm not-prose">
          <ol className="space-y-4">
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Type or Paste:</strong> Simply start typing in the editor or paste your text from any document. The statistics update instantly as you write.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Analyze the Stats:</strong> Check the sidebar for word, character, sentence, and paragraph counts. Monitor the reading time to gauge content length.</p>
            </li>
            <li className="flex gap-4">
              <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <p className="text-gray-700 dark:text-gray-300"><strong>Upload Files:</strong> Have a text file ready? Use our secure upload feature to import .txt files directly into the analyzer for a quick report.</p>
            </li>
          </ol>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Key Analytical Features</h3>
        <div className="grid md:grid-cols-2 gap-6 not-prose">
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <Type className="w-5 h-5" /> <span>Real-time Counting</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Zero lag. Your stats update with every keystroke, providing immediate feedback on your progress.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <Clock className="w-5 h-5" /> <span>Reading Time Estimator</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Calculates how long it will take the average person to read your text, perfect for planning scripts and blog posts.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <AlignLeft className="w-5 h-5" /> <span>Structure Breakdown</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Goes beyond words to count sentences and paragraphs, helping you maintain a healthy text rhythm.</p>
          </div>
          <div className="p-5 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800">
            <div className="flex items-center gap-2 mb-2 font-bold text-blue-600">
              <ShieldCheck className="w-5 h-5" /> <span>Privacy Guaranteed</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">Your text is never sent to a server. Everything you type remains local to your browser session.</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-12 mb-4">Why Accuracy Matters in Writing</h3>
        <p>
          In professional environments, adhering to character and word limits isn't just a suggestion—it's often a hard requirement. Our tool ensures you never miss a mark by:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Social Media Optimization:</strong> Ensure your tweets stay under 280 characters or your LinkedIn posts hit the ideal length for engagement.</li>
          <li><strong>Academic Integrity:</strong> Stay within the required word count for essays and research papers to avoid grade penalties.</li>
          <li><strong>Meta Descriptions:</strong> Write perfect SEO titles and descriptions that won't get cut off in Google search results (staying under 160 characters).</li>
          <li><strong>Technical Documentation:</strong> Maintain concise language in manuals and help guides to improve user comprehension.</li>
        </ul>

        <h3 className="text-2xl font-bold mt-12 mb-4">Privacy Note</h3>
        <p>
          Files are processed locally in your browser whenever possible and are not uploaded to our server for this tool. We understand that your writing—whether it's a private journal entry or a sensitive business proposal—is confidential. Our 100% client-side processing ensures that your words stay under your control. No data is stored or logged. This tool is operated by <strong>frost</strong>.
        </p>

        <h3 className="text-2xl font-bold mt-12 mb-6 flex items-center gap-2">
          <HelpCircle className="w-7 h-7 text-blue-600" />
          Frequently Asked Questions
        </h3>
        <div className="space-y-6 not-prose">
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">How is reading time calculated?</h4>
            <p className="text-gray-600 dark:text-gray-400">We use an average adult reading speed of 225 words per minute. While actual speeds vary, this is the industry standard for estimating content length.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Are spaces included in the character count?</h4>
            <p className="text-gray-600 dark:text-gray-400">We provide two metrics: Characters with spaces and characters without spaces. This helps you meet different requirements for different platforms.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Is there a limit to how much text I can paste?</h4>
            <p className="text-gray-600 dark:text-gray-400">Most modern browsers can handle hundreds of thousands of words without issue. For extremely large documents, we recommend using the file upload feature.</p>
          </div>
          <div className="p-6 bg-white dark:bg-gray-950 rounded-2xl border border-gray-100 dark:border-gray-800">
            <h4 className="font-bold text-lg mb-2">Do you save my text for later?</h4>
            <p className="text-gray-600 dark:text-gray-400">No. Once you refresh or close the page, your text is permanently removed from the browser's memory. Always remember to save your work elsewhere!</p>
          </div>
        </div>

        <h3 className="text-2xl font-bold mt-16 mb-6">Explore More Tools</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 not-prose max-w-2xl">
          <Link href="/json-formatter" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <FileJson className="w-6 h-6 text-yellow-500" />
            <span className="font-medium">JSON Formatter</span>
          </Link>
          <Link href="/docx-to-html" className="p-4 bg-white dark:bg-gray-950 rounded-xl border border-gray-100 dark:border-gray-800 flex items-center gap-3 hover:border-blue-400 transition-colors">
            <FileText className="w-6 h-6 text-red-500" />
            <span className="font-medium">DOCX to HTML</span>
          </Link>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 text-sm text-gray-500 text-center">
          &copy; {new Date().getFullYear()} FileMagic. Created by frost. All rights reserved.
        </div>
      </div>
    </div>
  );
}
