import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://filemagic.eu.cc';
  const lastModified = new Date();

  const routes = [
    '',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/file-security',
    '/disclaimer',
    '/pdf-merge',
    '/pdf-split',
    '/pdf-remove-pages',
    '/pdf-rotate',
    '/jpg-to-pdf',
    '/images-to-pdf',
    '/image-compressor',
    '/image-resizer',
    '/image-background-color',
    '/docx-to-html',
    '/excel-to-csv',
    '/csv-to-excel',
    '/json-formatter',
    '/word-counter',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));
}
