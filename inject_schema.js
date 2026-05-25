const fs = require('fs');
const path = require('path');
const appDir = path.join(process.cwd(), 'src', 'app');

// Tools that should get WebApplication schema
const appTools = [
  'pdf-merge', 'pdf-split', 'pdf-remove-pages', 'pdf-rotate', 
  'jpg-to-pdf', 'images-to-pdf', 'image-compressor', 'image-resizer', 
  'image-background-color', 'docx-to-html', 'excel-to-csv', 'csv-to-excel', 
  'json-formatter', 'word-counter', 'color-converter', 'base64-converter', 
  'url-encoder-decoder', 'timestamp-converter', 'uuid-generator', 'text-case-converter'
];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (file === 'layout.tsx' && dir !== appDir) { // Skip root layout
      const content = fs.readFileSync(fullPath, 'utf8');
      const folderName = path.basename(dir);
      
      const metaMatch = content.match(/export const metadata: Metadata = getStaticMetadata\((['"][^'"]+['"]),\s*(['"][^'"]+['"]),\s*['"][^'"]+['"]\);/);
      
      if (metaMatch) {
        const titleKeyRaw = metaMatch[1].replace(/['"]/g, '');
        const descKeyRaw = metaMatch[2].replace(/['"]/g, '');
        const toolKey = titleKeyRaw.split('.title')[0]; // tools.pdfMerge
        
        let isApp = appTools.includes(folderName);

        if (!content.includes('SchemaOrg')) {
          let newContent = content;
          
          // Add imports
          newContent = newContent.replace('import { getStaticMetadata', 'import { getStaticMetadata, getStaticFaqs } from "@/lib/i18n/server";\nimport SchemaOrg from "@/components/SchemaOrg";\n//');
          // cleanup double imports if any
          newContent = newContent.replace('// } from "@/lib/i18n/server";', '');

          // Add layout children wrap
          const layoutMatch = newContent.match(/export default function Layout\(\{ children \}: \{ children: React\.ReactNode \}\) \{\s*return <>\s*\{children\}\s*<\/>;\s*\}/);
          if (layoutMatch) {
            const replacement = `export default function Layout({ children }: { children: React.ReactNode }) {
  const meta = getStaticMetadata("${titleKeyRaw}", "${descKeyRaw}", "/${folderName}");
  const faqs = getStaticFaqs("${toolKey}");

  return (
    <>
      <SchemaOrg 
        isApp={${isApp}} 
        toolName={meta.title as string} 
        toolDescription={meta.description as string} 
        url={meta.alternates?.canonical as string} 
        faqs={faqs} 
      />
      {children}
    </>
  );
}`;
            newContent = newContent.replace(layoutMatch[0], replacement);
            fs.writeFileSync(fullPath, newContent);
            console.log('Injected schema into ' + fullPath);
          }
        }
      }
    }
  }
}

processDir(appDir);
