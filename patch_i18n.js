const fs = require('fs');

let en = fs.readFileSync('src/lib/i18n/en.ts', 'utf8');

const patches = [
  {
    tool: 'csvToExcel',
    insert: `
      whyXlsx: "XLSX is the standard format for modern Microsoft Excel documents.",
      excelVsCsvTitle: "CSV vs Excel (XLSX)",
      excelVsCsvItems: [
        "CSV is plain text, Excel supports formatting.",
        "CSV cannot hold formulas, Excel can.",
        "CSV is generally smaller, Excel files are larger.",
        "CSV only supports one sheet, Excel supports multiple sheets."
      ],
      faq: {
        q4: "Can I convert large CSV files?",
        a4: "Yes, our local processing can handle large CSV files efficiently.",`
  },
  {
    tool: 'excelToCsv',
    insert: `
      proTip: "Pro Tip: CSV files are smaller and faster to process.",
      whyCsvTitle: "Why use CSV?",
      whyCsvItems: [
        "CSV is widely supported by almost all data tools.",
        "CSV is plain text and easy to read.",
        "CSV is lightweight.",
        "CSV is perfect for database imports."
      ],
      faq: {
        q4: "Will my formulas be preserved?",
        a4: "No, CSV format only stores the computed values, not formulas.",`
  },
  {
    tool: 'compressImage',
    insert: `
      optimizationTitle: "Advanced Optimization",
      optimizationIntro: "Our tool uses advanced algorithms to reduce file size:",
      optimizationItems: [
        "Intelligent color quantization",
        "Removal of unnecessary metadata",
        "Optimal compression ratio selection",
        "Lossless optimization where possible"
      ],
      faq: {
        q4: "Is there a limit on image dimensions?",
        a4: "No strict limit, but extremely large images might take longer to process.",`
  },
  {
    tool: 'imagesToPdf',
    insert: `
      intro: {
        p1: "Sharing multiple photos or scans can be messy. Converting your images into a single, organized PDF file ensures they are viewed in the correct order and format.",
        p2: "Whether you are compiling receipts, sharing a portfolio, or sending scanned documents, our browser-based tool makes it fast and privacy-focused.",
        p3: "Create a cohesive document from your scattered image files in seconds."
      },
      useCases: {
        title: "Common Use Cases",
        item1: "Creating portfolios from design mocks",
        item2: "Compiling scanned receipts into one document",
        item3: "Sharing photo albums easily",
        item4: "Preparing documents for print",
        item5: "Consolidating lecture notes"
      },
      faq: {
        q4: "Can I reorder images after uploading?",
        a4: "Yes, you can drag and drop images to reorder them.",
        q5: "Are my images cropped?",
        a5: "No, images are scaled to fit the PDF pages properly.",`
  },
  {
    tool: 'jsonFormatter',
    insert: `
      jsonInput: "JSON Input",
      format: "Format",
      minify: "Minify",
      pastePlaceholder: "Paste your JSON data here...",
      validate: "Validate",
      copy: "Copy",
      download: "Download",
      uploadLabel: "Upload JSON file",
      whyFormatTitle: "Why format JSON?",
      whyFormatDesc: "Formatting makes your JSON readable and easier to debug.",
      deepDive: "Well-structured JSON is critical for modern web applications.",
      integrityTitle: "Data Integrity",
      integrityItems: [
        "All formatting is done locally in your browser.",
        "Your data is not intentionally sent to FileMagic servers.",
        "Original data structure is preserved.",
        "Syntax errors are highlighted without modifying your data."
      ],
      faq: {
        q4: "Does it support large JSON files?",
        a4: "Yes, our tool can format reasonably large JSON files directly in your browser.",`
  },
  {
    tool: 'pdfMerge',
    insert: `
      useCases: {
        title: "Common Use Cases",
        item1: "Combine monthly reports into an annual summary",
        item2: "Merge scanned pages into a single document",
        item3: "Create a comprehensive portfolio",
        item4: "Consolidate invoices for tax purposes"
      },
      faq: {
        q4: "Is there a limit on the number of PDFs?",
        a4: "You can merge multiple PDFs, though performance depends on your device.",
        q5: "Does merging reduce quality?",
        a5: "No, the original quality of your PDFs is preserved.",`
  },
  {
    tool: 'pdfRemovePages',
    insert: `
      pagesInputLabel: "Pages to Remove",
      pagesInputPlaceholder: "e.g., 1, 3, 5-8",
      intro: {
        p1: "Got a large PDF with unnecessary pages? Removing unwanted pages from a PDF shouldn't be a hassle. Our free online tool makes it incredibly easy.",
        p2: "Our page remover works entirely in your browser to protect your privacy.",
        p3: "Quickly trim your document by removing unnecessary pages."
      },
      useCases: {
        title: "Common Use Cases",
        intro: "Here is why people use our page remover:",
        item1: "Remove blank pages from scanned documents",
        item2: "Delete confidential information before sharing",
        item3: "Extract only the relevant chapters",
        item4: "Reduce file size by dropping unused sections",
        item5: "Clean up presentation slides"
      },
      faq: {
        q4: "Can I remove multiple ranges at once?",
        a4: "Yes, you can specify multiple pages and ranges like 1, 3, 5-8.",
        q5: "Will the remaining pages be modified?",
        a5: "No, the remaining pages are kept exactly as they were.",`
  },
  {
    tool: 'timestampConverter',
    insert: `
      currentTime: "Current Time",
      timestampPlaceholder: "Enter Unix timestamp...",
      useNow: "Use Now",`
  },
  {
    tool: 'uuidGenerator',
    insert: `
      count: "Number of UUIDs",
      noDashes: "Remove Dashes",
      generate: "Generate",`
  },
  {
    tool: 'wordCounter',
    insert: `
      textPlaceholder: "Type or paste your text here...",
      wordCount: "Words",
      charCount: "Characters",
      sentenceCount: "Sentences",
      paragraphCount: "Paragraphs",
      readingTimeShort: "min read",
      whyUseTitle: "Why Use Our Word Counter?",
      whyUseItems: [
        "Perfect for essays and assignments with strict word limits.",
        "Helps optimize SEO content length.",
        "Calculates estimated reading time automatically.",
        "Privacy First – text is processed locally.",
        "Works instantly as you type."
      ],
      faq: {
        q4: "How is reading time calculated?",
        a4: "Reading time is estimated based on an average reading speed of 225 words per minute.",`
  }
];

patches.forEach(patch => {
  let toolIndex = en.indexOf(patch.tool + ': {');
  if (toolIndex === -1) toolIndex = en.indexOf('    ' + patch.tool + ': {');
  if (toolIndex === -1) toolIndex = en.indexOf('  ' + patch.tool + ': {');
  if (toolIndex === -1) toolIndex = en.indexOf('\\n' + patch.tool + ': {');

  if (toolIndex !== -1) {
    if (patch.insert.includes('faq: {')) {
      const parts = patch.insert.split('faq: {');
      const newProps = parts[0];
      const newFaqs = parts[1];

      const insertPos = en.indexOf('{', toolIndex) + 1;
      en = en.substring(0, insertPos) + newProps + en.substring(insertPos);

      const newToolIndex = toolIndex;
      const faqIndex = en.indexOf('faq: {', newToolIndex);
      if (faqIndex !== -1 && faqIndex < en.indexOf('exploreMore:', newToolIndex)) {
        en = en.substring(0, faqIndex + 6) + newFaqs + en.substring(faqIndex + 6);
      }
    } else {
      if (patch.insert.includes('intro: {')) {
        const parts = patch.insert.split('intro: {');
        const newProps = parts[0];
        const newIntro = parts[1];
        const insertPos = en.indexOf('{', toolIndex) + 1;
        en = en.substring(0, insertPos) + newProps + en.substring(insertPos);

        const newToolIndex = toolIndex;
        const introIndex = en.indexOf('intro: {', newToolIndex);
        if (introIndex !== -1) {
          // Replace entire old intro section with new intro since we provided it completely in patch
          const endOfIntro = en.indexOf('},', introIndex) + 2;
          en = en.substring(0, introIndex) + 'intro: {' + newIntro + '},' + en.substring(endOfIntro);
        }
      } else {
        const insertPos = en.indexOf('{', toolIndex) + 1;
        en = en.substring(0, insertPos) + patch.insert + en.substring(insertPos);
      }
    }
  } else {
     console.log('Tool not found:', patch.tool);
  }
});

// Write to file
fs.writeFileSync('src/lib/i18n/en.ts', en);
console.log("en.ts i18n keys patched!");
