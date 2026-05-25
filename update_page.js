const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// Update categories to include desc
const categoriesStart = content.indexOf('const allCategories = useMemo(() => [');
const categoriesEnd = content.indexOf('], [locale]);');

if (categoriesStart !== -1 && categoriesEnd !== -1) {
  let categoriesContent = content.substring(categoriesStart, categoriesEnd);
  
  categoriesContent = categoriesContent.replace(
    /title: t\("home\.categories\.pdfTools"\),/g,
    `title: t("home.categories.pdfTools"),
        desc: t("home.categories.pdfToolsDesc"),`
  );
  
  categoriesContent = categoriesContent.replace(
    /title: t\("home\.categories\.imageTools"\),/g,
    `title: t("home.categories.imageTools"),
        desc: t("home.categories.imageToolsDesc"),`
  );

  categoriesContent = categoriesContent.replace(
    /title: t\("home\.categories\.dataTools"\),/g,
    `title: t("home.categories.dataTools"),
        desc: t("home.categories.dataToolsDesc"),`
  );

  categoriesContent = categoriesContent.replace(
    /title: t\("home\.categories\.utilityTools"\),/g,
    `title: t("home.categories.utilityTools"),
        desc: t("home.categories.utilityToolsDesc"),`
  );

  content = content.substring(0, categoriesStart) + categoriesContent + content.substring(categoriesEnd);
}

// Ensure the UI renders the description
const renderStart = content.indexOf('category.title}');
const renderEnd = content.indexOf('<div className="grid', renderStart);

if (renderStart !== -1 && renderEnd !== -1) {
  content = content.substring(0, renderStart + 15) + 
  `
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{category.desc}</p>
                ` + 
  content.substring(renderEnd);
}

// Expand Why FileMagic
const mainContentStart = content.indexOf('home.whyLocalP1');
const mainContentEnd = content.indexOf('home.builtForTitle');

if (mainContentStart !== -1 && mainContentEnd !== -1) {
  content = content.replace(
    /\{t\(\"home\.whyLocalP1\"\)\}/g,
    `<span dangerouslySetInnerHTML={{ __html: t("home.whyLocalP1") }} />`
  );
  content = content.replace(
    /\{t\(\"home\.whyLocalP2\"\)\}/g,
    `<span dangerouslySetInnerHTML={{ __html: t("home.whyLocalP2") }} />`
  );
}

// Replace the lock icon in the trust features since we updated text
content = content.replace(/<Lock className="w-6 h-6" \/>/g, '<User className="w-6 h-6" />');
// ensure User is imported
if (!content.includes('User,')) {
    content = content.replace(/import \{/g, 'import { User, ');
}

fs.writeFileSync('src/app/page.tsx', content);
console.log('Done injecting categories and trust into page.tsx');
