import { blogs } from "@/data/blogs";
import BlogCard from "@/components/BlogCard";
import { Metadata } from "next";
import Link from "next/link";

type Role = "customer" | "seller";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: { role?: string };
}): Promise<Metadata> {
  const role = searchParams?.role === "seller" ? "seller" : "customer";
  return {
    title: `${role === "customer" ? "Customer" : "Seller"} Insights - LiquidAuto`,
    description: `Discover expert ${
      role === "customer" ? "car buying tips and guides" : "automotive business strategies"
    } with our liquid glass interface.`,
  };
}

const TagButton = ({
  tag,
  role,
  currentTag,
}: {
  tag: string;
  role: Role;
  currentTag?: string;
}) => (
  <Link
    href={`/blogs?role=${role}&tag=${tag}`}
    className={`liquid-button transition-all duration-300 ${
      currentTag === tag
        ? "bg-gradient-to-r from-blue-500/40 to-purple-500/40 text-white border-white/40"
        : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white border-white/20 hover:border-white/40"
    }`}
  >
    {tag}
  </Link>
);

export default function BlogsPage({
  searchParams,
}: {
  searchParams: { role?: string; tag?: string };
}) {
  const role: Role =
    searchParams?.role === "seller" ? "seller" : "customer";
  const currentTag = searchParams?.tag;

  const allBlogs = blogs[role];
  const filteredBlogs = currentTag
    ? allBlogs.filter((blog) => blog.tags.includes(currentTag))
    : allBlogs;

  const allTags = [...new Set(allBlogs.flatMap((blog) => blog.tags))];

  return (
    <div className="min-h-screen py-12 sm:py-20">
      {/* Floating Background Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl float"></div>
      <div className="absolute bottom-40 right-20 w-40 h-40 bg-purple-400/5 rounded-full blur-2xl float animation-delay-2000"></div>

      <div className="container mx-auto px-4 sm:px-6 relative">
        {/* Header Section */}
        <div className="text-center mb-16 space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-shadow-glass">
            <span className="gradient-text">
              {role === "customer" ? "Customer" : "Seller"}
            </span>
            <span className="block mt-2">Insights</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto text-shadow-glass">
            {currentTag
              ? `Discover expert insights tagged with "${currentTag}"`
              : role === "customer" 
                ? "Expert advice and tips to help you make smart car buying decisions"
                : "Advanced strategies and insights to accelerate your automotive business"}
          </p>

          {/* Stats */}
          <div className="flex justify-center gap-8 pt-8">
            <div className="liquid-card p-4 text-center">
              <div className="text-2xl font-bold gradient-text">{allBlogs.length}</div>
              <div className="text-white/80 text-sm">Articles</div>
            </div>
            <div className="liquid-card p-4 text-center">
              <div className="text-2xl font-bold gradient-text">{allTags.length}</div>
              <div className="text-white/80 text-sm">Topics</div>
            </div>
          </div>
        </div>

        {/* Filter Tags */}
        <div className="mb-16">
          <div className="liquid-card p-6 max-w-4xl mx-auto">
            <h3 className="text-lg font-semibold text-white mb-4 text-center text-shadow-glass">
              Filter by Topic
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                href={`/blogs?role=${role}`}
                className={`liquid-button transition-all duration-300 ${
                  !currentTag
                    ? "bg-gradient-to-r from-blue-500/40 to-purple-500/40 text-white border-white/40"
                    : "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white border-white/20 hover:border-white/40"
                }`}
              >
                All Topics
              </Link>
              {allTags.map((tag) => (
                <TagButton
                  key={tag}
                  tag={tag}
                  role={role}
                  currentTag={currentTag}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="text-center mb-8">
          <p className="text-white/70 text-shadow-glass">
            Showing {filteredBlogs.length} of {allBlogs.length} articles
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {filteredBlogs.map((blog, index) => (
            <div 
              key={blog.id} 
              style={{ animationDelay: `${index * 100}ms` }}
              className="opacity-0 animate-fade-in"
            >
              <BlogCard blog={blog} role={role} />
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredBlogs.length === 0 && (
          <div className="text-center py-20">
            <div className="liquid-card p-12 max-w-md mx-auto">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-white mb-2 text-shadow-glass">
                No articles found
              </h3>
              <p className="text-white/70 mb-6 text-shadow-glass">
                Try selecting a different topic or view all articles.
              </p>
              <Link
                href={`/blogs?role=${role}`}
                className="liquid-button bg-gradient-to-r from-blue-500/30 to-purple-500/30 hover:from-blue-500/50 hover:to-purple-500/50 text-white"
              >
                View All Articles
              </Link>
            </div>
          </div>
        )}

        {/* Back to Home */}
        <div className="text-center mt-16">
          <Link
            href={`/?role=${role}`}
            className="liquid-button bg-white/10 hover:bg-white/20 text-white border border-white/20 hover:border-white/40"
          >
            <span className="flex items-center justify-center gap-2">
              ← Back to Home
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
