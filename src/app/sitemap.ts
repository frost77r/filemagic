import { MetadataRoute } from 'next';
import { getAllBlogPosts } from '@/lib/blog';

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://filemagic.eu.cc';
  const routes = [
    '', '/blog', '/about', '/contact', '/privacy-policy', '/terms', '/file-security', '/disclaimer',
    '/pdf-merge', '/pdf-split', '/pdf-reorder', '/pdf-remove-pages', '/pdf-rotate', '/pdf-to-images',
    '/jpg-to-pdf', '/images-to-pdf', '/image-converter', '/image-compressor', '/image-resizer',
    '/remove-exif', '/image-background-color', '/docx-to-html', '/excel-to-csv', '/csv-to-excel',
    '/json-formatter', '/word-counter', '/color-converter', '/base-converter', '/text-deduplicator', '/base64-converter',
    '/csv-to-json', '/json-to-csv', '/json-to-toml', '/toml-to-json', '/json-to-xml', '/xml-formatter',
    '/chmod-calculator', '/mac-address-generator', '/random-port-generator', '/sql-formatter',
    '/temperature-converter', '/percentage-calculator', '/palette-generator',
    '/url-encoder-decoder', '/timestamp-converter', '/uuid-generator', '/text-case-converter',
    '/qr-code-generator', '/file-hash-checker', '/password-generator', '/jwt-decoder', '/crontab-generator',
    '/text-diff', '/json-yaml-converter', '/markdown-preview', '/regex-tester', '/ipv4-subnet-calculator',
    '/html-entity-converter', '/url-slug-generator', '/lorem-ipsum-generator', '/roman-numeral-converter',
    '/morse-code-converter',
    '/http-status-code', '/mime-type-lookup', '/user-agent-parser', '/url-parser', '/ipv4-converter',
    '/text-to-binary', '/text-to-unicode', '/nato-phonetic-alphabet', '/ascii-art-generator', '/emoji-picker',
    '/ulid-generator', '/meta-tag-generator', '/svg-placeholder-generator', '/email-normalizer', '/device-info',
    '/eta-calculator', '/keyboard-key-code', '/math-expression-calculator', '/password-strength', '/stopwatch', '/basic-auth-generator', '/docker-run-to-compose', '/iban-validator', '/ipv6-ula-generator', '/phone-number-parser', '/json-compress', '/json-diff', '/list-converter', '/string-obfuscator', '/yaml-viewer',
  ];
  const baseRoutes = routes.map((route) => ({ url: `${baseUrl}${route}` }));
  const blogRoutes = getAllBlogPosts().map((post) => ({ url: `${baseUrl}/blog/${post.slug}`, lastModified: post.date }));
  return [...baseRoutes, ...blogRoutes];
}
