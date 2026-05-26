const fs = require('fs');
const filePath = 'src/lib/i18n/en.ts';
let en = fs.readFileSync(filePath, 'utf8');

// Grammar fixes
en = en.replace(/is are not/g, 'are not');
en = en.replace(/No\.\./g, 'No.');
en = en.replace(/1\. 1\./g, '1.');
en = en.replace(/2\. 2\./g, '2.');
en = en.replace(/3\. 3\./g, '3.');

// Privacy and security wording adjustments
en = en.replace(/100% locally/g, 'locally');
en = en.replace(/100% Privacy/g, 'Privacy First');
en = en.replace(/operates 100% locally/g, 'operates locally');
en = en.replace(/complete confidentiality/g, 'enhanced privacy');
en = en.replace(/never uploaded to our servers/g, 'not intentionally uploaded to FileMagic servers for local-only tools');
en = en.replace(/never leave your device/g, 'are not intentionally sent to FileMagic servers');
en = en.replace(/never leaves your device/g, 'is not intentionally sent to FileMagic servers');
en = en.replace(/No uploads,/g, 'Local processing,');
en = en.replace(/zero access to your documents/g, 'no intentional access to your documents');
en = en.replace(/We have zero access/g, 'We do not intentionally access');
en = en.replace(/100% secure/gi, 'secure');
en = en.replace(/completely safe/gi, 'safe');

fs.writeFileSync(filePath, en);
console.log("Privacy and grammar issues fixed.");
