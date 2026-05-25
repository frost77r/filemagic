import { MetadataRoute } from 'next';
import { getAllBlogPosts } from '@/lib/blog';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://filemagic.eu.cc';
  const lastModified = new Date();

  const routes = [
    '',
    '/blog',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/file-security',
    '/disclaimer',
    '/pdf-merge',
    '/pdf-split',
    '/pdf-reorder',
    '/pdf-remove-pages',
    '/pdf-rotate',
    '/pdf-to-images',
    '/jpg-to-pdf',
    '/images-to-pdf',
    '/image-converter',
    '/image-compressor',
    '/image-resizer',
    '/remove-exif',
    '/image-background-color',
    '/docx-to-html',
    '/excel-to-csv',
    '/csv-to-excel',
    '/json-formatter',
    '/word-counter',
    '/color-converter',
    '/base64-converter',
    '/url-encoder-decoder',
    '/timestamp-converter',
    '/uuid-generator',
    '/text-case-converter',
  ];

  const baseRoutes = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified,
    changeFrequency: route === '' ? 'daily' : 'weekly' as any,
    priority: route === '' ? 1 : 0.8,
  }));

  const blogRoutes = getAllBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'monthly' as any,
    priority: 0.6,
  }));

  return [...baseRoutes, ...blogRoutes];
}
