const fs = require('fs');
let content = fs.readFileSync('src/lib/i18n/en.ts', 'utf8');

const newHomeTools = `
        imageConverter: "Image Converter",
        imageConverterDesc: "Convert between WebP, JPG, PNG",
        removeExif: "Remove EXIF",
        removeExifDesc: "Strip metadata from photos",
        pdfToImages: "PDF to Images",
        pdfToImagesDesc: "Convert PDF pages to JPG/PNG",
        pdfReorder: "Reorder PDF",
        pdfReorderDesc: "Rearrange PDF pages visually",
`;

const toolsIndex = content.indexOf('tools: {');
if (toolsIndex !== -1) {
  content = content.substring(0, toolsIndex + 8) + newHomeTools + content.substring(toolsIndex + 8);
  fs.writeFileSync('src/lib/i18n/en.ts', content);
  console.log('Added 4 tools to home.tools list');
}
