const fs = require('fs');
const path = require('path');
const appDir = path.join(process.cwd(), 'src', 'app');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (file === 'layout.tsx') {
      const content = fs.readFileSync(fullPath, 'utf8');
      
      const metaMatch = content.match(/const meta = getStaticMetadata\((['"][^'"]+['"]),\s*(['"][^'"]+['"])\);/);
      if (metaMatch) {
        const titleKey = metaMatch[1];
        const descKey = metaMatch[2];
        const folderName = '/' + path.basename(dir);
        let newContent = content.replace(
          metaMatch[0],
          `export const metadata: Metadata = getStaticMetadata(${titleKey}, ${descKey}, '${folderName}');`
        );
        // remove the old export const metadata block
        newContent = newContent.replace(/export const metadata: Metadata = \{[\s\S]*?\};\n\n/, '');
        newContent = newContent.replace(/export const metadata: Metadata = \{[\s\S]*?\};\n/, '');
        
        fs.writeFileSync(fullPath, newContent);
        console.log('Updated ' + fullPath);
      }
    }
  }
}

// Fix server.ts import
const serverTsPath = path.join(process.cwd(), 'src', 'lib', 'i18n', 'server.ts');
let serverTs = fs.readFileSync(serverTsPath, 'utf8');
if (serverTs.includes('import type { Metadata } from "next";') && !serverTs.startsWith('import type { Metadata } from "next";')) {
  serverTs = serverTs.replace('import type { Metadata } from "next";\n\n', '');
  serverTs = 'import type { Metadata } from "next";\n' + serverTs;
  fs.writeFileSync(serverTsPath, serverTs);
  console.log('Fixed import in server.ts');
}

processDir(appDir);
