import Link from "next/link";

type Blog = {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
};

type Role = "customer" | "seller";

const BlogCard = ({ blog, role }: { blog: Blog; role: Role }) => {
  return (
    <article className="group liquid-card overflow-hidden hover:scale-105 transform transition-all duration-500">
      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 group-hover:from-blue-500/20 group-hover:via-purple-500/20 group-hover:to-pink-500/20 transition-all duration-500"></div>
      
      {/* Floating Orb Effect */}
      <div className="absolute -top-10 -right-10 w-20 h-20 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-xl group-hover:scale-150 transition-transform duration-700"></div>
      
      <div className="relative p-6 sm:p-8">
        {/* Header with Date and Tags */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
          <div className="glass-dark px-4 py-2 rounded-full text-sm text-white/80 text-shadow-glass w-fit">
            📅 {new Date(blog.date).toLocaleDateString('en-US', { 
              month: 'short', 
              day: 'numeric', 
              year: 'numeric' 
            })}
          </div>
          <div className="flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="glass text-xs px-3 py-1 rounded-full text-white/90 border border-white/20 hover:border-white/40 transition-all duration-300 text-shadow-glass"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-xl sm:text-2xl font-bold mb-4 text-white text-shadow-glass leading-tight">
          <Link
            href={`/blogs/${blog.id}?role=${role}`}
            className="hover:gradient-text transition-all duration-300 group-hover:scale-105 inline-block"
          >
            {blog.title}
          </Link>
        </h3>

        {/* Excerpt */}
        <p className="text-white/80 mb-6 line-clamp-3 leading-relaxed text-shadow-glass">
          {blog.excerpt}
        </p>

        {/* Read More Button */}
        <Link
          href={`/blogs/${blog.id}?role=${role}`}
          className="inline-flex items-center liquid-button bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30 text-white font-medium group-hover:scale-105 transition-all duration-300"
        >
          <span>Read More</span>
          <svg 
            className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </Link>
      </div>

      {/* Bottom Glow Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500/50 via-purple-500/50 to-pink-500/50 group-hover:h-2 transition-all duration-300"></div>
    </article>
  );
};

export default BlogCard;
