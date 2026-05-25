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
    
    // Check if it already has RelatedTools
    if (!content.includes('RelatedTools')) {
      // Add import
      content = content.replace(
        'import { useI18n } from "@/lib/i18n/context";',
        'import { useI18n } from "@/lib/i18n/context";\nimport RelatedTools from "@/components/RelatedTools";'
      );
      
      // Find the exploreMore section
      const exploreTitleRegex = /<h3[^>]*>\{t\([^)]*\.exploreMore"\)\}<\/h3>/;
      const exploreMatch = content.match(exploreTitleRegex);
      
      if (exploreMatch) {
        const startIndex = exploreMatch.index;
        // Find the copyright footer div which comes after the grid
        const footerIndex = content.indexOf('<div className="mt-12 pt-8 border-t', startIndex);
        
        if (footerIndex !== -1) {
          const before = content.substring(0, startIndex);
          const after = content.substring(footerIndex);
          const replacement = `<RelatedTools currentPath="/${dir}" />\n\n        `;
          content = before + replacement + after;
          
          fs.writeFileSync(filePath, content);
          console.log(`Updated ${dir}/page.tsx`);
        } else {
           console.log(`Could not find footer in ${dir}`);
        }
      } else {
        // Fallback for some hardcoded explores like Image Compressor
        const exploreTitleTextRegex = /<h3[^>]*>\{t\("tools\.[^.]+\.exploreMore"\)\}<\/h3>/;
        const match2 = content.match(exploreTitleTextRegex);
        if(match2) {
           const startIndex = match2.index;
           const footerIndex = content.indexOf('<div className="mt-12 pt-8 border-t', startIndex);
           if (footerIndex !== -1) {
             const before = content.substring(0, startIndex);
             const after = content.substring(footerIndex);
             const replacement = `<RelatedTools currentPath="/${dir}" />\n\n        `;
             content = before + replacement + after;
             fs.writeFileSync(filePath, content);
             console.log(`Updated ${dir}/page.tsx (fallback regex)`);
           }
        } else {
           console.log(`Could not find exploreMore in ${dir}`);
        }
      }
    }
  }
}
