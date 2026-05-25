const fs = require('fs');
const path = require('path');

function getFiles(dir, files_) {
  files_ = files_ || [];
  let files = fs.readdirSync(dir);
  for (let i in files) {
    let name = dir + '/' + files[i];
    if (fs.statSync(name).isDirectory()) {
      getFiles(name, files_);
    } else if (name.endsWith('.tsx')) {
      files_.push(name);
    }
  }
  return files_;
}

const files = getFiles('src/app');
let updatedCount = 0;

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  let originalContent = content;

  // 1. pdf-lib
  if (content.includes('import { PDFDocument } from "pdf-lib";') || content.includes('import { PDFDocument, degrees } from "pdf-lib";')) {
    content = content.replace(/import \{ PDFDocument(?:, degrees)? \} from "pdf-lib";\r?\n/g, '');
    
    content = content.replace(/const pdfDoc = await PDFDocument\.create\(\);/g, 'const { PDFDocument } = await import("pdf-lib");\n    const pdfDoc = await PDFDocument.create();');
    content = content.replace(/const pdfDoc = await PDFDocument\.load\(([^)]+)\);/g, 'const { PDFDocument } = await import("pdf-lib");\n    const pdfDoc = await PDFDocument.load($1);');
    content = content.replace(/const srcDoc = await PDFDocument\.load\(([^)]+)\);/g, 'const { PDFDocument } = await import("pdf-lib");\n    const srcDoc = await PDFDocument.load($1);');
    
    if (file.includes('pdf-rotate')) {
      content = content.replace(/const \{ PDFDocument \} = await import\("pdf-lib"\);/g, 'const { PDFDocument, degrees } = await import("pdf-lib");');
    }
  }
  
  // 2. browser-image-compression
  if (content.includes('import imageCompression from "browser-image-compression";')) {
    content = content.replace(/import imageCompression from "browser-image-compression";\r?\n/g, '');
    content = content.replace(/const compressedFile = await imageCompression\(([^,]+), options\);/g, 'const imageCompression = (await import("browser-image-compression")).default;\n      const compressedFile = await imageCompression($1, options);');
  }

  // 3. xlsx
  if (content.includes('import * as XLSX from "xlsx";')) {
    content = content.replace(/import \* as XLSX from "xlsx";\r?\n/g, '');
    content = content.replace(/const workbook = XLSX\.read\(/g, 'const XLSX = await import("xlsx");\n      const workbook = XLSX.read(');
    content = content.replace(/const worksheet = XLSX\.utils/g, 'const XLSX = await import("xlsx");\n      const worksheet = XLSX.utils');
  }

  // 4. mammoth
  if (content.includes('import mammoth from "mammoth";')) {
    content = content.replace(/import mammoth from "mammoth";\r?\n/g, '');
    content = content.replace(/const result = await mammoth\.convertToHtml\(/g, 'const mammoth = (await import("mammoth")).default;\n      const result = await mammoth.convertToHtml(');
  }
  
  // 5. jszip
  if (content.includes('import JSZip from "jszip";')) {
    content = content.replace(/import JSZip from "jszip";\r?\n/g, '');
    content = content.replace(/const zip = new JSZip\(\);/g, 'const JSZip = (await import("jszip")).default;\n      const zip = new JSZip();');
  }

  if (content !== originalContent) {
    fs.writeFileSync(file, content);
    console.log('Updated dynamically imports in', file);
    updatedCount++;
  }
}
console.log('Total files updated:', updatedCount);
