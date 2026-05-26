const fs = require('fs');

['text-case-converter', 'timestamp-converter', 'url-encoder-decoder', 'uuid-generator'].forEach(tool => {
  const file = `src/app/${tool}/page.tsx`;
  let content = fs.readFileSync(file, 'utf8');
  content = content.replace(/<li key={i} className="flex gap-4">/g, '<div key={i} className="flex gap-4">');
  fs.writeFileSync(file, content);
});
console.log("Fixed map lists.");
