const fs = require('fs');
let content = fs.readFileSync('src/lib/i18n/en.ts', 'utf8');

const startIndex = content.indexOf('home: {');
const endIndex = content.indexOf('tools: {', startIndex);
if (startIndex !== -1 && endIndex !== -1) {
  const newHomeSection = `home: {
    heroTitle: "Free Online PDF, Image & File Tools",
    heroSubtitle: "Merge PDFs, compress images, convert data, and format text. Private, browser-based tools. No account required.",
    searchPlaceholder: "Search tools...",
    noResults: 'No tools found matching "{query}"',
    clearSearch: "Clear search",
    popularLabel: "Popular:",
    trust: {
      privacyTitle: "Browser-Based Processing",
      privacyDesc: "Files are processed locally on your device whenever possible.",
      localTitle: "No Sign-Up Required",
      localDesc: "Use all our tools instantly without creating an account.",
      secureTitle: "Fast & Lightweight",
      secureDesc: "Get your files processed quickly without unnecessary bloat.",
    },
    whyLocalTitle: "Why FileMagic?",
    whyLocalP1: "We believe file tools should be simple, fast, and respect your privacy. FileMagic is built on a Privacy-First Design philosophy. Unlike traditional online converters that force you to upload sensitive documents to remote servers, we utilize modern WebAssembly to perform Local Processing right in your browser.",
    whyLocalP2: "Our tools are Simple and Clutter-Free. We focus on doing one thing well, without confusing menus or aggressive upselling. Everything is designed to be lightweight and Works on Modern Browsers across your desktop and mobile devices seamlessly.",
    learnMore: "Learn more about file security",
    builtForTitle: "Built for everyday private file tasks",
    builtForDesc: "FileMagic is an independent browser-based utility project focused on simple, useful tools for common PDF, image, document, and data tasks. We aim to provide useful utilities that respect user privacy. We don't require accounts, and we strive to keep these tools free and accessible for everyone.",
    faq: [
      {
        q: "Are my files uploaded to a server?",
        a: "Most FileMagic tools are designed to run locally in your browser. This means your files never leave your device. If a specific tool requires server-side processing, we will clearly state it on that tool's page.",
      },
      {
        q: "Is FileMagic free to use?",
        a: "Yes, FileMagic is completely free to use. We support the site through non-intrusive advertisements to cover our hosting and development costs.",
      },
      {
        q: "Do I need to create an account?",
        a: "No! We believe in friction-free utility. You can use every tool on FileMagic instantly without signing up, logging in, or providing an email address.",
      },
      {
        q: "What file size limits apply?",
        a: "To ensure stable performance within your browser, most tools have a generous 20MB limit. Memory-intensive tasks (like complex PDF merging or high-res image processing) may be limited to 10MB to prevent browser crashes.",
      },
      {
        q: "Which tools run locally?",
        a: "The vast majority of our tools, including PDF Merging, Image Compression, JSON formatting, and text converters, run 100% locally in your browser using modern web APIs and WebAssembly.",
      },
    ],
    categories: {
      pdfTools: "PDF Tools",
      pdfToolsDesc: "Securely edit, merge, split, and convert PDF documents locally.",
      imageTools: "Image Tools",
      imageToolsDesc: "Compress and resize images quickly without losing quality.",
      dataTools: "Document & Data Tools",
      dataToolsDesc: "Convert between various document and spreadsheet formats.",
      utilityTools: "Text & Utility Tools",
      utilityToolsDesc: "Format code, count words, and convert text encodings.",
    },
    `;

  content = content.substring(0, startIndex) + newHomeSection + content.substring(endIndex);
  fs.writeFileSync('src/lib/i18n/en.ts', content);
  console.log('Updated en.ts translations.');
} else {
  console.log('Could not find boundaries.');
}