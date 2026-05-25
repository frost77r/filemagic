const fs = require('fs');

function replaceBlock(content, key, newBlock) {
  const startStr = `    ${key}: {`;
  const startIndex = content.indexOf(startStr);
  if (startIndex === -1) {
    console.log('Could not find', key);
    return content;
  }

  let openBrackets = 0;
  let endIndex = -1;

  for (let i = startIndex + startStr.length - 1; i < content.length; i++) {
    if (content[i] === '{') openBrackets++;
    if (content[i] === '}') openBrackets--;

    if (openBrackets === 0) {
      endIndex = i + 1; // index of '}'
      // Check if next char is ','
      if (content[endIndex] === ',') {
          endIndex++;
      }
      endIndex++; // advance past ','
      break;
    }
  }

  if (endIndex !== -1) {
    return content.substring(0, startIndex) + `    ${key}: {\n${newBlock}\n    },` + content.substring(endIndex);
  }
  return content;
}

let content = fs.readFileSync('src/lib/i18n/en.ts', 'utf8');

const blocks = {
  pdfMerge: `      title: "Merge PDF Online for Free",
      subtitle: "Merge multiple PDF files into a single document instantly in your browser. Free, secure, no account required. Process PDFs locally without uploading.",
      uploadLabel: "Select PDF files to merge",
      whyTitle: "Why Use Our Free PDF Merger?",
      intro: {
        p1: "Combining multiple PDF documents shouldn't require expensive software or risky online uploads. Our free online PDF merger lets you join PDFs instantly.",
        p2: "Designed with privacy in mind, our tool processes your files directly in your web browser. This means your sensitive documents never leave your device, ensuring complete confidentiality.",
      },
      howTo: {
        title: "How to merge PDFs online",
        step1: "Drag and drop your PDF files into the upload area above, or click to select files from your device.",
        step2: "Drag the files to rearrange them into your desired order. You can also remove any files you selected by mistake.",
        step3: "Click the <strong>Process Now</strong> button. Your files will be merged instantly, and the combined PDF will download automatically.",
      },
      features: {
        title: "Key Features",
        item1Title: "100% Free & No Sign-up",
        item1Desc: "Merge as many PDFs as you need without creating an account, entering an email, or paying any fees.",
        item2Title: "Local Browser Processing",
        item2Desc: "Your files are merged securely on your own device. We don't upload or store your documents on our servers.",
        item3Title: "Drag & Drop Reordering",
        item3Desc: "Easily change the order of your PDFs before merging using our intuitive drag-and-drop interface.",
        item4Title: "Fast & Lightweight",
        item4Desc: "Experience instant merging without the latency of uploading and downloading large files.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Are my PDF files uploaded to your servers?",
        a1: "No. Our Merge PDF tool utilizes modern WebAssembly to process and combine your files entirely within your local web browser. Your data remains completely private.",
        q2: "Is this PDF merger really free to use?",
        a2: "Yes! FileMagic provides this tool completely free of charge. You don't need to sign up, provide a credit card, or deal with hidden paywalls.",
        q3: "Is there a limit to how many files I can merge?",
        a3: "You can merge multiple files at once. However, to prevent your browser from crashing due to memory limits, we recommend keeping the total combined size under 20MB.",
      },
      exploreMore: "Explore Related Tools"`,

  pdfRemovePages: `      title: "Remove Pages from PDF Online for Free",
      subtitle: "Easily delete and remove pages from your PDF documents directly in your browser. Fast, free, and secure local processing without sign-up.",
      uploadLabel: "Select PDF file to remove pages from",
      whyTitle: "Why Use Our PDF Page Remover?",
      intro: {
        p1: "Got a large PDF with unnecessary pages? Removing unwanted pages from a PDF shouldn't be a hassle. Our free online tool makes it incredibly easy.",
        p2: "Unlike other tools that force you to upload your confidential files to the cloud, our page remover works entirely in your browser to protect your privacy.",
      },
      howTo: {
        title: "How to remove pages from a PDF",
        step1: "Upload the PDF document you want to edit by dragging and dropping it into the area above.",
        step2: "Select the specific pages you wish to remove. You can preview the pages to ensure you're deleting the right ones.",
        step3: "Click <strong>Process Now</strong>. The selected pages will be deleted and the new, smaller PDF will be downloaded locally.",
      },
      features: {
        title: "Key Features",
        item1Title: "100% Free to Use",
        item1Desc: "Remove pages from your PDF documents without paying any subscription fees.",
        item2Title: "Privacy by Design",
        item2Desc: "We process everything locally so your sensitive PDFs remain on your device.",
        item3Title: "Visual Page Selection",
        item3Desc: "See visual thumbnails of your PDF pages to accurately select which ones to remove.",
        item4Title: "Instant Results",
        item4Desc: "Because it runs in your browser, the page removal happens instantly.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Will this tool reduce my PDF file size?",
        a1: "Yes, removing pages from your PDF will naturally reduce its overall file size.",
        q2: "Do I need to install any software?",
        a2: "No installation is required. Everything runs directly inside your modern web browser.",
        q3: "Can anyone else see the pages I removed?",
        a3: "Absolutely not. Your files are processed locally on your device, meaning we have zero access to your documents or the removed pages.",
      },
      exploreMore: "Explore Related Tools"`,

  imagesToPdf: `      title: "Convert Images to PDF Online for Free",
      subtitle: "Convert JPG, PNG, and WebP images to a single PDF document securely. Free browser-based image to PDF converter with no account required.",
      uploadLabel: "Select images to convert (JPG, PNG, WebP)",
      whyTitle: "Why Convert Images to PDF?",
      intro: {
        p1: "Sharing multiple photos or scans can be messy. Converting your images into a single, organized PDF file ensures they are viewed in the correct order and format.",
        p2: "Whether you are compiling receipts, sharing a portfolio, or sending scanned documents, our local browser-based tool makes it fast and completely private.",
      },
      howTo: {
        title: "How to convert images to PDF online",
        step1: "Drag and drop your images (JPG, PNG, WebP) into the upload box.",
        step2: "Reorder the images by dragging them into your preferred sequence.",
        step3: "Click <strong>Process Now</strong> to instantly generate and download your new PDF document.",
      },
      features: {
        title: "Key Features",
        item1Title: "Instant Conversion",
        item1Desc: "Convert images to PDF in seconds without the wait times of traditional online converters.",
        item2Title: "No Sign-Up Required",
        item2Desc: "Get started immediately. We don't ask for your email or require an account.",
        item3Title: "Total Privacy",
        item3Desc: "Your photos and scanned images are processed locally. We never upload them to our servers.",
        item4Title: "Supports Multiple Formats",
        item4Desc: "Easily combine JPG, PNG, and WebP images into a single, cohesive PDF.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Is there a limit on how many images I can convert?",
        a1: "You can convert multiple images at once, as long as the total combined file size remains under 20MB for optimal browser performance.",
        q2: "Will my images lose quality?",
        a2: "No, our tool embeds your images into the PDF document while preserving their original quality.",
        q3: "Are my personal photos uploaded anywhere?",
        a3: "No. All image processing happens locally within your web browser. Your privacy is fully protected.",
      },
      exploreMore: "Explore Related Tools"`,

  compressImage: `      title: "Compress Image Online for Free",
      subtitle: "Reduce image file size significantly without losing visible quality. Free local-first image compressor. No uploads, no account required.",
      uploadLabel: "Select an image to compress",
      whyTitle: "Why Use Our Free Image Compressor?",
      intro: {
        p1: "Large image files can slow down websites, take up valuable storage space, and exceed email attachment limits. Our free online image compressor solves this.",
        p2: "Using advanced browser-based compression algorithms, we significantly reduce your image file size while maintaining excellent visual fidelity—all without uploading your files.",
      },
      howTo: {
        title: "How to compress an image online",
        step1: "Select or drag-and-drop the image you want to compress into the area above.",
        step2: "The tool will automatically apply smart compression algorithms locally in your browser.",
        step3: "Download the compressed image. You'll instantly see how much file size was saved.",
      },
      features: {
        title: "Key Features",
        item1Title: "Smart Compression",
        item1Desc: "Achieve up to 80% reduction in file size with virtually no noticeable loss in visual quality.",
        item2Title: "Local Processing",
        item2Desc: "Your photos never leave your device. Compression happens securely in your browser.",
        item3Title: "No Registration",
        item3Desc: "Compress your images for free, without creating an account or dealing with paywalls.",
        item4Title: "Fast & Unlimited",
        item4Desc: "Compress as many images as you need without waiting for server uploads or queues.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Will compressing my image make it blurry?",
        a1: "Our smart compression uses optimized algorithms that significantly reduce file size while maintaining high visual quality. Most users cannot tell the difference.",
        q2: "What image formats are supported?",
        a2: "We currently support standard web image formats including JPG, PNG, and WebP.",
        q3: "Are my photos uploaded to a server?",
        a3: "No. FileMagic's image compressor is a local-first tool. Your images are compressed right on your device using browser technology.",
      },
      exploreMore: "Explore Related Tools"`,

  jsonFormatter: `      title: "Format and Beautify JSON Online for Free",
      subtitle: "Format, validate, and beautify your JSON code instantly. A free, private, browser-based JSON formatter and validator with no sign-up needed.",
      whyTitle: "Why Use Our JSON Formatter?",
      intro: {
        p1: "Dealing with unformatted, minified JSON data is a nightmare for developers. Our free online JSON Formatter makes your data human-readable instantly.",
        p2: "Unlike other tools that log your data on their servers, our formatter is strictly local. Your API responses and configuration files remain completely private.",
      },
      howTo: {
        title: "How to format JSON online",
        step1: "Paste your minified or unformatted JSON string into the input text area.",
        step2: "Our tool will automatically validate and beautify the code instantly.",
        step3: "Click the copy button to copy the formatted JSON, or download it as a file.",
      },
      features: {
        title: "Key Features",
        item1Title: "Instant Beautification",
        item1Desc: "Turn messy JSON strings into clean, readable, and properly indented code.",
        item2Title: "Syntax Validation",
        item2Desc: "Quickly spot syntax errors. The tool will alert you if your JSON is invalid.",
        item3Title: "100% Private",
        item3Desc: "Your JSON data is never transmitted over the internet. Formatting happens locally.",
        item4Title: "No Account Required",
        item4Desc: "A completely free developer tool with no sign-up or usage limits.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Does this tool log my JSON data?",
        a1: "Absolutely not. The JSON formatting and validation logic runs entirely via JavaScript in your web browser. No data is sent to our servers.",
        q2: "Can it handle large JSON files?",
        a2: "Yes, modern browsers can handle surprisingly large JSON objects. However, extremely massive files (e.g., hundreds of megabytes) might slow down the browser.",
        q3: "What indentation does it use?",
        a3: "By default, our JSON formatter uses a clean 2-space indentation for optimal readability.",
      },
      exploreMore: "Explore Related Tools"`
};

for (const [key, block] of Object.entries(blocks)) {
  content = replaceBlock(content, key, block);
}

fs.writeFileSync('src/lib/i18n/en.ts', content);
console.log('Updated first batch of tools');
