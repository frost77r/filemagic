const fs = require('fs');
const path = require('path');

let enTsContent = fs.readFileSync('src/lib/i18n/en.ts', 'utf8');
enTsContent = enTsContent.replace('export default en;', 'module.exports = en;');

const tsc = require('typescript');
const result = tsc.transpileModule(enTsContent, { compilerOptions: { module: tsc.ModuleKind.CommonJS }});
fs.writeFileSync('temp_en.js', result.outputText);

const enDict = require('./temp_en.js');

function flatten(obj, prefix = "") {
  const res = {};
  for (const [key, value] of Object.entries(obj)) {
    const p = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      res[p] = value;
    } else if (value && typeof value === "object") {
      Object.assign(res, flatten(value, p));
    }
  }
  return res;
}

const flatEn = flatten(enDict);

function extractKeysFromDir(dir) {
  let results = [];
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      results = results.concat(extractKeysFromDir(fullPath));
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      // Only match t("...") or t(`...`) where it starts with tools., home., etc
      const regex = /t\(['"`]((?:tools|home|nav|footer|common)\.[^'"`]+)['"`]\)/g;
      let match;
      while ((match = regex.exec(content)) !== null) {
        results.push({ key: match[1], file: fullPath });
      }
    }
  }
  return results;
}

const allKeys = extractKeysFromDir('src/app');
const missingKeysMap = {};

for (const {key, file} of allKeys) {
  // If the key has dynamic parts like `tools.pdfSplit.faq.q${i}`, we can't fully validate it statically this simply,
  // but we can check if flatEn has ANY key starting with that prefix.
  if (key.includes('${')) continue;

  if (!flatEn[key]) {
    if (!missingKeysMap[file]) missingKeysMap[file] = [];
    if (!missingKeysMap[file].includes(key)) {
      missingKeysMap[file].push(key);
    }
  }
}

let missingCount = 0;
for (const [file, keys] of Object.entries(missingKeysMap)) {
  console.log(`\nFile: ${file}`);
  keys.forEach(k => {
    console.log(`  Missing: ${k}`);
    missingCount++;
  });
}
console.log(`\nTotal missing keys: ${missingCount}`);
