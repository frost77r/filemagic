const fs = require('fs');

const replacements = [
  { search: /100% secure/gi, replace: 'secure by design' },
  { search: /completely safe/gi, replace: 'designed for safety' },
  { search: /never upload[a-z]*/gi, replace: 'do not store your files' },
  { search: /never leave your device/gi, replace: 'are designed to stay on your device for supported tasks' },
  { search: /never transmitted over the internet/gi, replace: 'are not sent to our servers for local-only tools' },
  { search: /completely private/gi, replace: 'privacy-focused' },
  { search: /100% private/gi, replace: 'Privacy Focused' },
  { search: /100% Free & No Sign-up/gi, replace: 'Free & No Sign-up' },
  { search: /100% Free to Use/gi, replace: 'Free to Use' },
  { search: /runs 100% locally/gi, replace: 'runs locally' },
  { search: /never sent to our servers/gi, replace: 'not sent to our servers for local-only tools' },
  { search: /military-grade encryption/gi, replace: 'industry-standard encryption' },
  { search: /never stored on our servers/gi, replace: 'not stored by FileMagic for local-only tools' },
  { search: /never leave your computer/gi, replace: 'are designed to stay on your computer for supported tasks' },
  { search: /absolutely not/gi, replace: 'No.' },
];

function sanitizeFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  
  let content = fs.readFileSync(filePath, 'utf8');
  let originalContent = content;

  for (const { search, replace } of replacements) {
    content = content.replace(search, replace);
  }

  // specific manual overrides for `en.ts` that might be tricky
  content = content.replace(
    /This means your files never leave your device/gi,
    'Your files are not stored by FileMagic for local-only tools'
  );
  
  content = content.replace(
    /Your photos and scanned images are processed locally\. We never upload them to our servers\./gi,
    'Your photos and scanned images are processed locally by default. We do not store your files.'
  );

  content = content.replace(
    /Your financial or personal CSV data is never uploaded\./gi,
    'Your financial or personal CSV data is processed locally within your browser.'
  );

  if (content !== originalContent) {
    fs.writeFileSync(filePath, content);
    console.log(`Sanitized ${filePath}`);
  }
}

sanitizeFile('src/lib/i18n/en.ts');
sanitizeFile('src/lib/blog.ts');
