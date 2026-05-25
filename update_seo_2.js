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
  csvToExcel: `      title: "Convert CSV to Excel Online for Free",
      subtitle: "Convert CSV data to Excel spreadsheets instantly in your web browser. Free local conversion, completely private with no account required.",
      uploadLabel: "Select CSV file to convert",
      whyTitle: "Why Convert CSV to Excel?",
      intro: {
        p1: "While CSV (Comma Separated Values) is great for raw data transfer, Excel (.xlsx) files are much better for formatting, charting, and data analysis.",
        p2: "Our browser-based tool allows you to instantly convert flat CSV files into rich Excel workbooks without ever uploading your sensitive data to the cloud.",
      },
      howTo: {
        title: "How to convert CSV to Excel online",
        step1: "Select or drag and drop your CSV file into the upload area.",
        step2: "The conversion engine will instantly process the tabular data locally.",
        step3: "Download your new Excel (.xlsx) file, ready for complex data analysis.",
      },
      features: {
        title: "Key Features",
        item1Title: "100% Privacy",
        item1Desc: "Your financial or personal CSV data is never uploaded. Conversion happens entirely on your device.",
        item2Title: "Fast & Free",
        item2Desc: "Convert files instantly without any paywalls, subscriptions, or wait times.",
        item3Title: "Accurate Formatting",
        item3Desc: "Our tool ensures that rows and columns are perfectly preserved in the resulting Excel document.",
        item4Title: "No Sign-Up",
        item4Desc: "Use the converter immediately without entering an email address or creating an account.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Can I convert large CSV files?",
        a1: "Yes, you can convert files up to 20MB. Because the process happens in your browser, extremely large files might slow down your device temporarily.",
        q2: "Will my data be stored on your servers?",
        a2: "No. FileMagic's CSV to Excel converter operates 100% locally. Your data is strictly kept on your machine.",
        q3: "Do I need Microsoft Excel installed?",
        a3: "No, you don't need Excel installed to perform the conversion. However, you will need compatible software (like Excel, Google Sheets, or Numbers) to open the resulting .xlsx file.",
      },
      exploreMore: "Explore Related Tools"`,

  excelToCsv: `      title: "Convert Excel to CSV Online for Free",
      subtitle: "Transform Excel files (XLSX, XLS) into CSV format securely in your browser. Free, fast data conversion tool with no sign-up required.",
      uploadLabel: "Select Excel file (XLSX, XLS)",
      whyTitle: "Why Convert Excel to CSV?",
      intro: {
        p1: "CSV files are the universal language for data exchange. If you need to import your Excel data into a database, CRM, or another software, CSV is often the required format.",
        p2: "Instead of opening heavy spreadsheet software, you can use our lightweight, browser-based tool to extract your data instantly and securely.",
      },
      howTo: {
        title: "How to convert Excel to CSV online",
        step1: "Upload your Excel document (.xlsx or .xls) using the drag-and-drop area above.",
        step2: "Our local processing engine will instantly parse the spreadsheet data.",
        step3: "Download the converted CSV file to your device.",
      },
      features: {
        title: "Key Features",
        item1Title: "Universal Compatibility",
        item1Desc: "Generate standard CSV files that are compatible with almost all data management systems.",
        item2Title: "Local Processing",
        item2Desc: "Protect your confidential spreadsheet data. The conversion happens securely on your own computer.",
        item3Title: "Lightning Fast",
        item3Desc: "No need to wait for a server to process your file. Convert your data in milliseconds.",
        item4Title: "Completely Free",
        item4Desc: "Enjoy unlimited conversions without creating an account or paying fees.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Which Excel formats are supported?",
        a1: "Our tool fully supports standard modern Excel formats, specifically .xlsx and .xls files.",
        q2: "Are my spreadsheets uploaded to your servers?",
        a2: "No. The Excel to CSV conversion happens entirely within your web browser. Your data remains private and secure.",
        q3: "What happens to multiple sheets in an Excel file?",
        a3: "Currently, our tool extracts the data from the first (active) sheet of your Excel workbook to generate the CSV.",
      },
      exploreMore: "Explore Related Tools"`,

  wordCounter: `      title: "Online Word and Character Counter for Free",
      subtitle: "Count words, characters, and sentences instantly in your browser. Free local text analysis tool perfect for writers and SEO professionals.",
      inputLabel: "Type or paste your text here",
      clear: "Clear Text",
      placeholder: "Start typing or paste your document here...",
      stats: "Text Statistics",
      words: "Words",
      characters: "Characters",
      charactersNoSpaces: "Characters (no spaces)",
      sentences: "Sentences",
      paragraphs: "Paragraphs",
      readingTime: "Reading Time",
      readingTimeValue: "~{minutes} min read",
      whyTitle: "Why Use Our Online Word Counter?",
      intro: {
        p1: "Whether you are a student writing an essay, an SEO professional crafting meta descriptions, or a social media manager adhering to character limits, knowing your exact word count is essential.",
        p2: "Our free online word counter goes beyond just counting words. It provides real-time statistics on characters, sentences, paragraphs, and even estimated reading time, all while keeping your text strictly local and private.",
      },
      howTo: {
        title: "How to count words and characters",
        step1: "Simply start typing directly into the text box, or paste text from your document.",
        step2: "The tool will instantly calculate the word count, character count, and other metrics in real-time.",
        step3: "Use the copy button to save your text, or click clear to start over.",
      },
      features: {
        title: "Key Features",
        item1Title: "Real-Time Updates",
        item1Desc: "Metrics update instantly as you type or paste. No need to click any submit buttons.",
        item2Title: "Comprehensive Stats",
        item2Desc: "Track words, characters (with and without spaces), sentences, and paragraphs all at once.",
        item3Title: "Total Privacy",
        item3Desc: "Your text is never sent to our servers. All analysis happens safely in your web browser.",
        item4Title: "Estimated Reading Time",
        item4Desc: "Get a quick estimate of how long it will take an average person to read your content.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Is my text saved or uploaded anywhere?",
        a1: "Absolutely not. Our word counter relies entirely on client-side JavaScript. Your text is analyzed within your browser and never leaves your device.",
        q2: "How is reading time calculated?",
        a2: "We estimate reading time based on an average reading speed of roughly 225 words per minute.",
        q3: "Does it count spaces as characters?",
        a3: "We provide two separate character counts: one that includes spaces (useful for Twitter limits) and one that excludes them.",
      },
      exploreMore: "Explore Related Tools"`,

  base64Converter: `      title: "Base64 Encoder and Decoder Online for Free",
      subtitle: "Encode text to Base64 or decode Base64 back to plain text instantly. Secure, browser-based string conversion tool. No account required.",
      encode: "Encode to Base64",
      decode: "Decode from Base64",
      plainText: "Plain Text",
      encodePlaceholder: "Enter text to encode...",
      decodePlaceholder: "Enter Base64 string to decode...",
      convert: "Convert",
      copy: "Copy result",
      copied: "Copied!",
      invalidInput: "Error: Invalid Base64 input string.",
      whyTitle: "Why Use Our Base64 Converter?",
      intro: {
        p1: "Base64 encoding is widely used in programming to transmit binary data over media that are designed to deal with textual data. It's essential for embedding images in CSS, sending API tokens, or handling complex data formats.",
        p2: "Our free online Base64 converter provides a secure and instant way to encode and decode strings directly in your browser without exposing your data to external servers.",
      },
      howTo: {
        title: "How to encode or decode Base64 online",
        step1: "Select your desired mode: 'Encode to Base64' or 'Decode from Base64'.",
        step2: "Paste your text or Base64 string into the input box.",
        step3: "Click 'Convert' to instantly view the result, then use the copy button to save it to your clipboard.",
      },
      features: {
        title: "Key Features",
        item1Title: "Two-Way Conversion",
        item1Desc: "Seamlessly switch between encoding plain text to Base64 and decoding Base64 strings back to plain text.",
        item2Title: "Local Processing",
        item2Desc: "Your strings are converted using built-in browser functions, ensuring complete data privacy.",
        item3Title: "Developer Friendly",
        item3Desc: "A lightweight, ad-free utility designed for developers who need quick and reliable encoding.",
        item4Title: "Instant Copy",
        item4Desc: "One-click copy functionality makes it easy to grab your encoded or decoded results.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "Is Base64 a form of encryption?",
        a1: "No, Base64 is an encoding scheme, not an encryption method. It is used to safely transport data, but it does not hide or secure the data from being read. Do not use Base64 to secure sensitive passwords.",
        q2: "Is my data sent to your servers during conversion?",
        a2: "No. The entire conversion process occurs locally on your device via JavaScript. Your text is never transmitted over the internet.",
        q3: "Why am I getting an 'Invalid Input' error?",
        a3: "This error occurs when you try to decode a string that is not properly formatted Base64 data.",
      },
      exploreMore: "Explore Related Tools"`,

  timestampConverter: `      title: "Unix Epoch Timestamp Converter Online for Free",
      subtitle: "Convert Unix epoch timestamps to human-readable dates and vice-versa. Free browser-based time converter for developers. No sign-up needed.",
      currentEpoch: "Current Unix Epoch Time:",
      copy: "Copy",
      copied: "Copied!",
      timestampToDate: "Timestamp to Date",
      dateToTimestamp: "Date to Timestamp",
      enterTimestamp: "Enter timestamp (seconds or milliseconds)",
      convert: "Convert",
      result: "Result:",
      localTime: "Local Time",
      utcTime: "UTC Time",
      relativeTime: "Relative",
      enterDate: "Enter Date & Time",
      whyTitle: "Why Use Our Timestamp Converter?",
      intro: {
        p1: "Unix timestamps (the number of seconds since January 1, 1970) are the backbone of modern computing and database architecture. However, they are completely illegible to humans.",
        p2: "Our free online timestamp converter bridges the gap between machine time and human time. Quickly translate epoch numbers into your local timezone or UTC without relying on clunky terminal commands.",
      },
      howTo: {
        title: "How to convert Unix timestamps",
        step1: "Choose whether you want to convert a 'Timestamp to Date' or a 'Date to Timestamp'.",
        step2: "Enter your timestamp (we support both seconds and milliseconds) or pick a date from the calendar.",
        step3: "The tool will instantly display the converted time in both UTC and your local time zone.",
      },
      features: {
        title: "Key Features",
        item1Title: "Auto-Detects Milliseconds",
        item1Desc: "Our tool automatically handles both standard Unix timestamps (seconds) and JavaScript timestamps (milliseconds).",
        item2Title: "Local & UTC Display",
        item2Desc: "View your converted dates in both universal UTC format and your specific local timezone.",
        item3Title: "Instant Processing",
        item3Desc: "Get your conversions in real-time. Everything runs instantly in your web browser.",
        item4Title: "Developer Focused",
        item4Desc: "A clean, ad-free interface designed specifically for programmers and system administrators.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "What is a Unix epoch timestamp?",
        a1: "A Unix timestamp is a system for describing a point in time. It represents the number of seconds that have elapsed since the Unix Epoch: 00:00:00 UTC on January 1, 1970.",
        q2: "Why is the year 2038 a problem?",
        a2: "The Year 2038 problem occurs because many 32-bit systems will run out of space to store the timestamp after January 19, 2038. Modern 64-bit systems have resolved this issue.",
        q3: "Does this tool track the timestamps I enter?",
        a3: "No. The timestamp conversion relies entirely on your browser's local JavaScript engine. No data is sent to our servers.",
      },
      exploreMore: "Explore Related Tools"`,

  uuidGenerator: `      title: "Generate UUIDs and GUIDs Online for Free",
      subtitle: "Generate secure version 4 UUIDs instantly in your browser. Free random GUID generator tool for developers with no account or sign-up required.",
      generateBtn: "Generate New UUIDs",
      quantity: "Quantity to generate (1-100)",
      copyAll: "Copy All",
      copiedAll: "All copied!",
      copy: "Copy",
      copied: "Copied!",
      uppercase: "Uppercase",
      hyphens: "Include Hyphens",
      whyTitle: "Why Use Our Free UUID Generator?",
      intro: {
        p1: "A UUID (Universally Unique Identifier), also known as a GUID, is a 128-bit number used to uniquely identify information in computer systems. They are essential for database keys, session IDs, and distributed architectures.",
        p2: "Our browser-based UUID generator provides a fast, secure, and free way to generate robust Version 4 (random) UUIDs in bulk without needing to write any code.",
      },
      howTo: {
        title: "How to generate UUIDs online",
        step1: "Select how many UUIDs you want to generate (up to 100 at a time).",
        step2: "Toggle your preferences, such as uppercase formatting or removing hyphens.",
        step3: "Click 'Generate' and use the copy buttons to instantly grab your new unique identifiers.",
      },
      features: {
        title: "Key Features",
        item1Title: "Version 4 UUIDs",
        item1Desc: "We generate standard RFC 4122 compliant Version 4 UUIDs using cryptographically strong random values.",
        item2Title: "Bulk Generation",
        item2Desc: "Generate up to 100 unique identifiers at once to populate your databases or test environments.",
        item3Title: "Formatting Options",
        item3Desc: "Easily toggle uppercase letters or strip hyphens to match your exact data requirements.",
        item4Title: "100% Private",
        item4Desc: "Your UUIDs are generated locally in your browser using the Crypto API and are never stored on our servers.",
      },
      privacy: {
        title: "Privacy First",
        desc: "This tool is designed to process files in your browser when supported. Some advanced features may require server-side processing in the future and will be clearly labeled.",
      },
      faq: {
        title: "Frequently Asked Questions",
        q1: "What is a Version 4 UUID?",
        a1: "A Version 4 UUID is generated using random numbers. It relies on a cryptographically secure pseudo-random number generator to ensure uniqueness.",
        q2: "Can a UUID be generated twice?",
        a2: "While theoretically possible, the probability of a collision (generating the same UUID v4 twice) is so astronomically low that it is practically impossible.",
        q3: "Are the UUIDs tracked or saved by FileMagic?",
        a3: "No. All UUIDs are generated entirely on your device using your browser's local Crypto API. We have no way of knowing what IDs were generated.",
      },
      exploreMore: "Explore Related Tools"`
};

for (const [key, block] of Object.entries(blocks)) {
  content = replaceBlock(content, key, block);
}

fs.writeFileSync('src/lib/i18n/en.ts', content);
console.log('Updated second batch of tools');
