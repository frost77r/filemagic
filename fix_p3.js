const fs = require('fs');

let en = fs.readFileSync('src/lib/i18n/en.ts', 'utf8');

en = en.replace(
  'p2: "Unlike other tools that force you to upload your files, our images to PDF converter runs entirely locally in your browser. Your images are designed to stay on your device for supported tasks.",',
  'p2: "Unlike other tools that force you to upload your files, our images to PDF converter runs entirely locally in your browser. Your images are designed to stay on your device for supported tasks.",\n        p3: "Create a cohesive document from your scattered image files in seconds.",'
);

en = en.replace(
  'p2: "Unlike other tools that force you to upload your confidential files to the cloud, our page remover works entirely in your browser to protect your privacy.",',
  'p2: "Unlike other tools that force you to upload your confidential files to the cloud, our page remover works entirely in your browser to protect your privacy.",\n        p3: "Quickly trim your document by removing unnecessary pages.",'
);

fs.writeFileSync('src/lib/i18n/en.ts', en);
console.log("Fixed intro.p3 keys.");
