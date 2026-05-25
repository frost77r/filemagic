const fs = require('fs');
const path = require('path');

// 1x1 blue pixel PNG as a static placeholder
const base64Data = "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QAAQFAQL+XyLIAAAAAElFTkSuQmCC";
const buffer = Buffer.from(base64Data, 'base64');
const publicDir = path.join(process.cwd(), 'public');

if (!fs.existsSync(publicDir)){
    fs.mkdirSync(publicDir);
}

fs.writeFileSync(path.join(publicDir, 'opengraph-image.png'), buffer);
console.log("Created public/opengraph-image.png");

const ogTsxPath = path.join(process.cwd(), 'src', 'app', 'opengraph-image.tsx');
if (fs.existsSync(ogTsxPath)) {
    fs.unlinkSync(ogTsxPath);
    console.log("Deleted src/app/opengraph-image.tsx");
}
