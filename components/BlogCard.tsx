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
    <article className="apple-card apple-card-elevated apple-card-padding-large apple-card-hoverable group">
      {/* Header with Date and Tags */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-3">
        <div className="apple-caption" style={{ 
          backgroundColor: 'var(--apple-bg-secondary)', 
          padding: 'var(--apple-spacing-xs) var(--apple-spacing-md)',
          borderRadius: 'var(--apple-radius-xl)',
          width: 'fit-content'
        }}>
          {new Date(blog.date).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })}
        </div>
        <div className="flex flex-wrap gap-2">
          {blog.tags.map((tag) => (
            <span
              key={tag}
              className="apple-caption"
              style={{
                padding: 'var(--apple-spacing-xs) var(--apple-spacing-md)',
                borderRadius: 'var(--apple-radius-xl)',
                backgroundColor: 'rgba(0, 122, 255, 0.1)',
                color: 'var(--apple-blue)',
                border: '1px solid rgba(0, 122, 255, 0.2)'
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Title */}
      <h3 className="apple-h4 mb-3">
        <Link
          href={`/blogs/${blog.id}?role=${role}`}
          className="hover:text-blue-600 transition-colors duration-200"
          style={{ color: 'var(--apple-text-primary)' }}
        >
          {blog.title}
        </Link>
      </h3>

      {/* Excerpt */}
      <p className="apple-body apple-text-secondary mb-4 line-clamp-3">
        {blog.excerpt}
      </p>

      {/* Read More Button */}
      <Link
        href={`/blogs/${blog.id}?role=${role}`}
        className="inline-flex items-center font-medium transition-colors duration-200"
        style={{ color: 'var(--apple-blue)' }}
      >
        <span>Read More</span>
        <svg 
          className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </Link>
    </article>
  );
};

export default BlogCard;
