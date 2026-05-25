"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useToolsConfig } from "@/lib/tools-config";

interface RelatedToolsProps {
  currentPath: string;
}

export default function RelatedTools({ currentPath }: RelatedToolsProps) {
  const categories = useToolsConfig();

  const allToolsFlat: any[] = [];
  let currentCategory = "";

  for (const cat of categories) {
    const toolsWithCat = cat.tools.map((t) => ({ ...t, categoryTitle: cat.title, categoryId: cat.id }));
    allToolsFlat.push(...toolsWithCat);
    if (cat.tools.some((t) => t.href === currentPath)) {
      currentCategory = cat.id;
    }
  }

  let recommendations: any[] = [];
  const pdfTools = allToolsFlat.filter((t) => t.categoryId === "pdf-tools" && t.href !== currentPath);
  const imageTools = allToolsFlat.filter((t) => t.categoryId === "image-tools" && t.href !== currentPath);
  const dataTools = allToolsFlat.filter((t) => t.categoryId === "data-tools" && t.href !== currentPath);
  const utilityTools = allToolsFlat.filter((t) => t.categoryId === "utility-tools" && t.href !== currentPath);

  if (currentCategory === "pdf-tools") {
    recommendations = [...pdfTools.slice(0, 3), imageTools[0]];
  } else if (currentCategory === "image-tools") {
    const imgToPdf = allToolsFlat.find((t) => t.href === "/images-to-pdf");
    recommendations = [...imageTools.slice(0, 2)];
    if (imgToPdf && imgToPdf.href !== currentPath) recommendations.push(imgToPdf);
    recommendations.push(pdfTools[0]);
  } else if (currentCategory === "data-tools") {
    recommendations = [
      allToolsFlat.find((t) => t.href === "/json-formatter"),
      allToolsFlat.find((t) => t.href === "/csv-to-excel"),
      allToolsFlat.find((t) => t.href === "/base64-converter"),
      allToolsFlat.find((t) => t.href === "/timestamp-converter"),
    ].filter(Boolean).filter((t) => t.href !== currentPath);
  } else if (currentCategory === "utility-tools") {
    recommendations = [
      allToolsFlat.find((t) => t.href === "/word-counter"),
      allToolsFlat.find((t) => t.href === "/text-case-converter"),
      allToolsFlat.find((t) => t.href === "/base64-converter"),
      allToolsFlat.find((t) => t.href === "/uuid-generator"),
    ].filter(Boolean).filter((t) => t.href !== currentPath);
  }

  // Deduplicate and fallback
  const uniqueRecs: any[] = [];
  const seen = new Set<string>();
  for (const r of recommendations) {
    if (r && !seen.has(r.href)) {
      uniqueRecs.push(r);
      seen.add(r.href);
    }
  }

  if (uniqueRecs.length < 4) {
    const extra = allToolsFlat.filter((t) => t.href !== currentPath && !seen.has(t.href));
    uniqueRecs.push(...extra.slice(0, 4 - uniqueRecs.length));
  }

  const finalRecs = uniqueRecs.slice(0, 4);

  return (
    <div className="mt-16 mb-8 not-prose w-full">
      <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Explore Related Tools</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {finalRecs.map((tool, idx) => (
          <Link
            key={idx}
            href={tool.href}
            className="group p-4 bg-white dark:bg-gray-950 border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm hover:shadow-md hover:border-primary-200 transition-all flex flex-col"
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className={`w-10 h-10 ${tool.color} dark:bg-opacity-10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}
              >
                {tool.icon}
              </div>
              <span className="font-bold text-base group-hover:text-primary-600 transition-colors line-clamp-1">
                {tool.name}
              </span>
            </div>
            <p className="text-xs text-gray-500 line-clamp-2 mb-3 h-8">{tool.desc}</p>
            <div className="mt-auto flex items-center justify-between">
              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded">
                {tool.categoryTitle}
              </span>
              <div className="flex items-center text-[10px] font-bold uppercase tracking-wider text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity">
                Open <ArrowRight className="w-3 h-3 ml-1" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
