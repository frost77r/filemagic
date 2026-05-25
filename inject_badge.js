const fs = require('fs');
const path = require('path');

const targetDirs = [
  'pdf-merge',
  'pdf-remove-pages',
  'images-to-pdf',
  'image-compressor',
  'json-formatter',
  'csv-to-excel',
  'excel-to-csv',
  'word-counter',
  'base64-converter',
  'timestamp-converter',
  'uuid-generator'
];

for (const dir of targetDirs) {
  const filePath = path.join(process.cwd(), 'src', 'app', dir, 'page.tsx');
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    
    if (!content.includes('PrivacyBadge')) {
      // Add import
      content = content.replace(
        'import { useI18n } from "@/lib/i18n/context";',
        'import { useI18n } from "@/lib/i18n/context";\nimport PrivacyBadge from "@/components/PrivacyBadge";'
      );
      
      // Inject component below subtitle
      const subtitleRegex = /<p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">\s*\{t\([^)]*\)\}\s*<\/p>/;
      const subtitleMatch = content.match(subtitleRegex);
      
      if (subtitleMatch) {
        const replacement = `${subtitleMatch[0]}\n        <PrivacyBadge localProcessing={true} />`;
        content = content.replace(subtitleMatch[0], replacement);
        
        fs.writeFileSync(filePath, content);
        console.log(`Injected PrivacyBadge into ${dir}`);
      } else {
        console.log(`Could not find subtitle in ${dir}`);
      }
    }
  }
}
