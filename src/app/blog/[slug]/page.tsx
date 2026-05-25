import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllBlogPosts, getBlogPost } from "@/lib/blog";
import { ArrowLeft, Calendar, User, ArrowRight } from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts();
  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const post = getBlogPost(resolvedParams.slug);

  if (!post) {
    return {
      title: "Post Not Found | FileMagic",
    };
  }

  const url = `https://filemagic.eu.cc/blog/${post.slug}`;

  return {
    title: `${post.title} | FileMagic Guides`,
    description: post.description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const resolvedParams = await params;
  const post = getBlogPost(resolvedParams.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/blog"
          className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-primary-600 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back to all guides
        </Link>

        <header className="mb-10 pb-10 border-b border-gray-200 dark:border-gray-800">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-6 text-gray-900 dark:text-white leading-tight">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-gray-500 dark:text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>{post.author}</span>
            </div>
          </div>
        </header>

        <article
          className="prose prose-lg dark:prose-invert max-w-none prose-headings:font-bold prose-a:text-primary-600 hover:prose-a:text-primary-500 mb-12"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {post.relatedToolUrl && post.relatedToolName && (
          <div className="bg-primary-50 dark:bg-primary-900/10 border border-primary-100 dark:border-primary-900/30 rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left mt-12">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                Ready to try it yourself?
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Use our free, local-first {post.relatedToolName} right in your browser.
              </p>
            </div>
            <Link
              href={post.relatedToolUrl}
              className="whitespace-nowrap inline-flex items-center justify-center bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-full transition-colors"
            >
              Open Tool <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
