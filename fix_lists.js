const fs = require('fs');
const path = require('path');

function replaceInDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      replaceInDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('<ol className="space-y-4">')) {
        content = content.replace(/<ol className="space-y-4">/g, '<div className="space-y-4">');
        content = content.replace(/<\/ol>/g, '</div>');
        content = content.replace(/<li className="flex gap-4">/g, '<div className="flex gap-4">');
        content = content.replace(/<\/li>/g, '</div>');
        fs.writeFileSync(fullPath, content);
        console.log(`Updated lists in ${fullPath}`);
      }
    }
  }
}

replaceInDir('src/app');
