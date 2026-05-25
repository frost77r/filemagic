import { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";
import { BookOpen, Calendar, ArrowRight } from "lucide-react";
import { getStaticMetadata } from "@/lib/i18n/server";

export const metadata: Metadata = getStaticMetadata("nav.blog", "home.heroSubtitle", "/blog");

export default function BlogIndex() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
          Guides & Articles
        </h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg">
          Insights, tutorials, and deep dives into document processing, privacy, and local-first technologies.
        </p>
      </div>

      <div className="max-w-4xl mx-auto grid gap-8">
        {blogPosts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group bg-white dark:bg-gray-950 border border-gray-200 dark:border-gray-800 rounded-3xl p-6 md:p-8 hover:border-primary-300 dark:hover:border-primary-700 transition-all hover:shadow-md flex flex-col md:flex-row gap-6 items-start"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 text-sm text-gray-500 mb-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  {post.date}
                </span>
                <span>•</span>
                <span>{post.author}</span>
              </div>
              <h2 className="text-2xl font-bold mb-3 group-hover:text-primary-600 transition-colors">
                {post.title}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                {post.description}
              </p>
              <span className="inline-flex items-center text-primary-600 font-medium text-sm group-hover:underline">
                Read Article <ArrowRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
