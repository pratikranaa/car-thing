import { blogs } from "@/data/blogs";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";

type Role = "customer" | "seller";

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { role?: string };
}): Promise<Metadata> {
  const role: Role =
    searchParams?.role === "seller" ? "seller" : "customer";
  const blog = blogs[role].find((b) => b.id === params.id);

  if (!blog) {
    return {
      title: "Article not found - LiquidAuto",
    };
  }

  return {
    title: `${blog.title} - LiquidAuto`,
    description: blog.excerpt,
  };
}

export default function BlogDetailPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { role?: string };
}) {
  const role: Role =
    searchParams?.role === "seller" ? "seller" : "customer";
  const blog = blogs[role].find((b) => b.id === params.id);

  if (!blog) {
    notFound();
  }

  // Get related articles (same role, different article)
  const relatedBlogs = blogs[role]
    .filter((b) => b.id !== blog.id)
    .slice(0, 3);

  return (
    <div className="min-h-screen py-12 sm:py-20">
      {/* Floating Background Elements */}
      <div className="absolute top-20 right-10 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl float"></div>
      <div className="absolute bottom-40 left-20 w-40 h-40 bg-purple-400/5 rounded-full blur-2xl float animation-delay-2000"></div>

      <div className="container mx-auto px-4 sm:px-6 relative">
        {/* Back Navigation */}
        <div className="mb-8">
          <Link
            href={`/blogs?role=${role}`}
            className="liquid-button bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40 inline-flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Articles
          </Link>
        </div>

        {/* Article Container */}
        <article className="max-w-4xl mx-auto">
          {/* Article Header */}
          <header className="liquid-card p-8 sm:p-12 mb-8 text-center">
            <div className="space-y-6">
              {/* Tags */}
              <div className="flex flex-wrap justify-center gap-2">
                {blog.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/blogs?role=${role}&tag=${tag}`}
                    className="glass text-sm px-4 py-2 rounded-full text-white/90 border border-white/20 hover:border-white/40 transition-all duration-300 text-shadow-glass hover:scale-105"
                  >
                    {tag}
                  </Link>
                ))}
              </div>

              {/* Title */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-shadow-glass leading-tight">
                {blog.title}
              </h1>

              {/* Date and Reading Time */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-white/80">
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <span className="text-shadow-glass">
                    {new Date(blog.date).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </span>
                </div>
                <div className="hidden sm:block w-1 h-1 bg-white/40 rounded-full"></div>
                <div className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-shadow-glass">5 min read</span>
                </div>
              </div>

              {/* Excerpt */}
              <p className="text-lg sm:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed text-shadow-glass">
                {blog.excerpt}
              </p>
            </div>
          </header>

          {/* Article Content */}
          <div className="liquid-card p-8 sm:p-12 mb-8">
            <div className="prose prose-lg max-w-none">
              <div className="text-white/90 leading-relaxed text-shadow-glass space-y-6">
                {blog.content.split('\n\n').map((paragraph, index) => (
                  <p key={index} className="text-lg leading-8">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Article Footer */}
            <div className="mt-12 pt-8 border-t border-white/20">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="text-white/80 text-shadow-glass">
                  <p className="text-sm">
                    Found this article helpful? Share it with others!
                  </p>
                </div>
                <div className="flex gap-3">
                  <button className="liquid-button bg-blue-500/20 hover:bg-blue-500/30 text-white p-3 rounded-full">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </button>
                  <button className="liquid-button bg-blue-600/20 hover:bg-blue-600/30 text-white p-3 rounded-full">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Related Articles */}
          {relatedBlogs.length > 0 && (
            <section className="liquid-card p-8 sm:p-12">
              <h2 className="text-2xl sm:text-3xl font-bold text-white text-shadow-glass mb-8 text-center">
                Related Articles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((relatedBlog) => (
                  <Link
                    key={relatedBlog.id}
                    href={`/blogs/${relatedBlog.id}?role=${role}`}
                    className="group liquid-card p-6 hover:scale-105 transition-all duration-300"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        {relatedBlog.tags.slice(0, 2).map((tag) => (
                          <span
                            key={tag}
                            className="glass text-xs px-3 py-1 rounded-full text-white/80 border border-white/20"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg font-semibold text-white text-shadow-glass group-hover:gradient-text transition-all duration-300">
                        {relatedBlog.title}
                      </h3>
                      <p className="text-white/70 text-sm line-clamp-2 text-shadow-glass">
                        {relatedBlog.excerpt}
                      </p>
                      <div className="flex items-center gap-2 text-white/60 text-xs">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {new Date(relatedBlog.date).toLocaleDateString('en-US', { 
                          month: 'short', 
                          day: 'numeric' 
                        })}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  );
}
