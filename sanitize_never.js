const fs = require('fs');
const filePath = 'src/lib/i18n/en.ts';
let en = fs.readFileSync(filePath, 'utf8');

en = en.replace(/We never see or store/g, 'We do not intentionally see or store');
en = en.replace(/never share/g, 'do not intentionally share');
en = en.replace(/never sent to any server/g, 'not intentionally sent to FileMagic servers');

fs.writeFileSync(filePath, en);
console.log("Fixed more 'never' phrases.");
