const fs = require('fs');
const path = require('path');
const appDir = path.join(process.cwd(), 'src', 'app');

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (file === 'layout.tsx' && dir !== appDir) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Check if it has SchemaOrg but no breadcrumbs
      if (content.includes('<SchemaOrg') && !content.includes('breadcrumbs={')) {
        const replacement = `<SchemaOrg
        breadcrumbs={[
          { name: "Home", url: "https://filemagic.eu.cc" },
          { name: meta.title as string, url: meta.alternates?.canonical as string }
        ]}`;
        
        content = content.replace('<SchemaOrg', replacement);
        fs.writeFileSync(fullPath, content);
        console.log('Added breadcrumbs to ' + fullPath);
      }
    }
  }
}

processDir(appDir);
