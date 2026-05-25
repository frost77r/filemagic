const fs = require('fs');
const path = require('path');
const appDir = path.join(process.cwd(), 'src', 'app');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (file === 'layout.tsx' && dir !== appDir) { // Skip root layout
      let content = fs.readFileSync(fullPath, 'utf8');
      
      const oldMetadataRegex = /export const metadata: Metadata = \{\s*title: `\$\{meta\.title\} \| FileMagic`,\s*description: meta\.description,\s*\};/g;
      
      if (oldMetadataRegex.test(content)) {
        content = content.replace(oldMetadataRegex, '');
        fs.writeFileSync(fullPath, content);
        console.log('Fixed metadata in ' + fullPath);
      }
    }
  }
}

processDir(appDir);
