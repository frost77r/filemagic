const fs = require('fs');
let content = fs.readFileSync('src/lib/i18n/en.ts', 'utf8');

const newToolsContent = `
    imageConverter: {
      title: "Image Converter Online for Free",
      subtitle: "Convert between WebP, JPG, and PNG formats instantly in your browser. Fast, free, and secure local processing with no sign-up required.",
      uploadLabel: "Select images to convert",
      formatLabel: "Target Format",
      whyTitle: "Why Use Our Image Converter?",
      intro: {
        p1: "Need to convert a WebP to JPG or a PNG to WebP? Our free online image converter handles the most popular web formats with ease.",
        p2: "Privacy is our priority. Your images are converted locally on your device using your browser's capabilities, meaning your personal photos are never uploaded to our servers.",
      },
      howTo: {
        title: "How to convert images online",
        step1: "Upload your images (WebP, JPG, or PNG) by dragging them into the box above.",
        step2: "Choose your desired output format from the dropdown menu.",
        step3: "Click <strong>Process Now</strong>. The converted images will be generated and downloaded to your device instantly.",
      },
      features: {
        title: "Key Features",
        item1Title: "Instant Local Conversion",
        item1Desc: "Files are processed right in your browser. No waiting for server queues or uploads.",
        item2Title: "Supports WebP, JPG, PNG",
        item2Desc: "Easily switch between the most common web image formats for better compatibility or performance.",
        item3Title: "Batch Processing",
        item3Desc: "Convert multiple images at once to save time and streamline your workflow.",
        item4Title: "No Account Needed",
        item4Desc: "Start converting immediately without any registration or email requirements.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Which formats can I convert?",
        a1: "You can convert between WebP, JPG, and PNG in any direction (e.g., WebP to PNG, JPG to WebP).",
        q2: "Will my images lose quality?",
        a2: "We use high-quality conversion settings to ensure your images look great while being compatible with your target format.",
        q3: "Is there a file size limit?",
        a3: "To ensure smooth browser performance, we recommend a total batch size under 20MB.",
      },
      exploreMore: "Explore Related Tools"
    },
    removeExif: {
      title: "Remove Image EXIF Metadata for Free",
      subtitle: "Strip GPS coordinates, camera settings, and personal metadata from your photos securely in your browser. Protect your privacy before sharing.",
      uploadLabel: "Select images to clean",
      whyTitle: "Why Remove EXIF Data?",
      intro: {
        p1: "When you take a photo, your phone often embeds hidden data like your exact GPS location, camera model, and date. Sharing these online can compromise your privacy.",
        p2: "Our EXIF remover strips all metadata by re-rendering the image data locally. Your original visual quality is preserved, but the hidden tracking data is gone.",
      },
      howTo: {
        title: "How to remove EXIF data",
        step1: "Upload the photos you want to clean by dragging them into the tool area.",
        step2: "The tool will automatically process the images locally to remove all metadata.",
        step3: "Click <strong>Process Now</strong> to download your privacy-cleaned photos.",
      },
      features: {
        title: "Key Features",
        item1Title: "GPS & Location Stripping",
        item1Desc: "Ensure your home or private locations aren't shared through your photo metadata.",
        item2Title: "Total Privacy",
        item2Desc: "Cleaning happens entirely in your browser. Your sensitive photos never leave your device.",
        item3Title: "Camera Info Removal",
        item3Desc: "Remove technical details like ISO, shutter speed, and camera serial numbers.",
        item4Title: "Fast & Free",
        item4Desc: "Protect your privacy in seconds without any costs or accounts.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "What is EXIF data?",
        a1: "EXIF data is metadata stored in image files that includes information about the camera, settings, and often the GPS location where the photo was taken.",
        q2: "Does this tool resize my image?",
        a2: "No, it keeps the original dimensions but re-encodes the pixels to ensure no hidden data remains.",
        q3: "Can I clean multiple photos at once?",
        a3: "Yes, you can upload and clean a batch of photos simultaneously.",
      },
      exploreMore: "Explore Related Tools"
    },
    pdfToImages: {
      title: "Convert PDF to Images Online for Free",
      subtitle: "Extract pages from your PDF and convert them into high-quality JPG or PNG images. Fast, secure, and runs locally in your browser.",
      uploadLabel: "Select PDF file to convert",
      whyTitle: "Why Convert PDF to Images?",
      intro: {
        p1: "Sometimes you only need a single page of a PDF as an image for a presentation, social media, or a website. Our PDF to Image converter makes this extraction easy.",
        p2: "Using local browser-based rendering, we turn your PDF pages into images without your documents ever touching our servers.",
      },
      howTo: {
        title: "How to convert PDF to images online",
        step1: "Upload your PDF document by dragging it into the designated area.",
        step2: "Our engine will process the PDF pages and prepare them for image conversion.",
        step3: "Click <strong>Process Now</strong> to generate a ZIP file containing all pages as individual images.",
      },
      features: {
        title: "Key Features",
        item1Title: "High Quality Rendering",
        item1Desc: "Convert PDF pages into clear, crisp images suitable for any professional use.",
        item2Title: "Private & Secure",
        item2Desc: "Your PDF content is rendered locally on your device. No cloud uploads required.",
        item3Title: "ZIP Export",
        item3Desc: "Download all your converted pages in a single, convenient ZIP file.",
        item4Title: "No Account Required",
        item4Desc: "Convert PDFs to images instantly without signing up or providing any personal info.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Which image formats can I get?",
        a1: "Our tool currently outputs high-quality PNG or JPG images from your PDF pages.",
        q2: "Can I convert a password-protected PDF?",
        a2: "You will need to remove the password protection from the PDF before it can be rendered into images.",
        q3: "Is there a page limit?",
        a3: "For very long PDFs (100+ pages), your browser might require significant memory. We recommend processing reasonable document lengths.",
      },
      exploreMore: "Explore Related Tools"
    },
    pdfReorder: {
      title: "Reorder PDF Pages Online for Free",
      subtitle: "Rearrange and organize the pages of your PDF document exactly how you want. Secure, local processing directly in your web browser.",
      uploadLabel: "Select PDF file to reorder",
      whyTitle: "Why Reorder PDF Pages?",
      intro: {
        p1: "Documents don't always come in the right order. Whether it's a scanned report or a compiled presentation, rearranging pages is key to a professional PDF.",
        p2: "Our PDF Reorder tool provides a simple drag-and-drop interface to organize your document locally, ensuring your data remains private and secure.",
      },
      howTo: {
        title: "How to reorder PDF pages online",
        step1: "Upload your PDF file. You'll see visual thumbnails of all the pages in the document.",
        step2: "Drag the thumbnails to move pages to their new positions.",
        step3: "Click <strong>Process Now</strong> to download your new, perfectly organized PDF file.",
      },
      features: {
        title: "Key Features",
        item1Title: "Visual Organization",
        item1Desc: "See exactly what each page looks like while you rearrange them for perfect accuracy.",
        item2Title: "Drag & Drop Interface",
        item2Desc: "Our intuitive UI makes reordering pages as simple as moving icons on your desktop.",
        item3Title: "Local-First Privacy",
        item3Desc: "Everything happens on your machine. We never see or store your sensitive PDF content.",
        item4Title: "Fast & Responsive",
        item4Desc: "No server-side processing means instant updates and zero lag while editing your PDF.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Does reordering affect the PDF quality?",
        a1: "No, reordering is a structural change. The original quality of images and text on each page is perfectly preserved.",
        q2: "Can I remove pages while reordering?",
        a2: "Yes, our interface allows you to remove unwanted pages while you are organizing the rest.",
        q3: "Is there a limit to the number of pages?",
        a3: "You can reorder PDFs of most standard sizes. For extremely large documents (50MB+), browser performance may vary.",
      },
      exploreMore: "Explore Related Tools"
    },
`;

const toolsIndex = content.indexOf('tools: {');
if (toolsIndex !== -1) {
  const insertIndex = content.indexOf('pdfMerge:', toolsIndex);
  if (insertIndex !== -1) {
    content = content.substring(0, insertIndex) + newToolsContent + content.substring(insertIndex);
    fs.writeFileSync('src/lib/i18n/en.ts', content);
    console.log('Added 4 new tools to en.ts');
  }
}
