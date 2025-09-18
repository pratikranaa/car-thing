import { blogs } from "@/data/blogs";
import BlogCard from "@/components/BlogCard";
import AppleFlowingText from "@/components/AppleFlowingText";
import AppleCard from "@/components/AppleCard";
import AppleButton from "@/components/AppleButton";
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
    <div className="min-h-screen">
      {/* Apple Hero Section */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          <div className="apple-section-header">
            <h1 className="apple-display-large apple-text-center">
              <AppleFlowingText 
                gradientPreset="blue-purple"
                trigger="scroll"
                animationDuration={4000}
              >
                {role === "customer" ? "Customer" : "Dealer"}
              </AppleFlowingText>
              <br />
              <AppleFlowingText 
                gradientPreset="purple-pink"
                trigger="scroll"
                animationDuration={3500}
              >
                Insights
              </AppleFlowingText>
            </h1>
            
            <p className="apple-body-large apple-text-center apple-text-secondary">
              {currentTag
                ? `Discover expert insights tagged with "${currentTag}"`
                : role === "customer" 
                  ? "Expert advice and tips to help you make smart car buying decisions"
                  : "Advanced strategies and insights to accelerate your automotive business"}
            </p>

            {/* Apple Stats */}
            <div className="flex justify-center gap-6 pt-8">
              <AppleCard variant="glass" padding="medium" className="text-center">
                <div className="apple-stat-number">
                  <AppleFlowingText 
                    gradientPreset="blue-cyan"
                    trigger="scroll"
                    showUnderline={false}
                  >
                    {allBlogs.length}
                  </AppleFlowingText>
                </div>
                <div className="apple-stat-label">Articles</div>
              </AppleCard>
              <AppleCard variant="glass" padding="medium" className="text-center">
                <div className="apple-stat-number">
                  <AppleFlowingText 
                    gradientPreset="blue-cyan"
                    trigger="scroll"
                    showUnderline={false}
                  >
                    {allTags.length}
                  </AppleFlowingText>
                </div>
                <div className="apple-stat-label">Topics</div>
              </AppleCard>
            </div>
          </div>
        </div>
      </section>

      {/* Apple Filter Section */}
      <section className="apple-section apple-section-secondary">
        <div className="apple-container apple-container-xl">
          <AppleCard variant="elevated" padding="large" className="max-w-4xl mx-auto">
            <h3 className="apple-h4 apple-text-center mb-6">
              Filter by{' '}
              <AppleFlowingText 
                gradientPreset="blue-purple"
                trigger="scroll"
                showUnderline={false}
              >
                Topic
              </AppleFlowingText>
            </h3>
            <div className="flex flex-wrap justify-center gap-3">
              <AppleButton
                variant={!currentTag ? "primary" : "secondary"}
                element="link"
                href={`/blogs?role=${role}`}
              >
                All Topics
              </AppleButton>
              {allTags.map((tag) => (
                <AppleButton
                  key={tag}
                  variant={currentTag === tag ? "primary" : "secondary"}
                  element="link"
                  href={`/blogs?role=${role}&tag=${tag}`}
                >
                  {tag}
                </AppleButton>
              ))}
            </div>
          </AppleCard>
        </div>
      </section>

      {/* Apple Blog Grid Section */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          {/* Results Count */}
          <div className="text-center mb-8">
            <p className="apple-body apple-text-secondary">
              Showing {filteredBlogs.length} of {allBlogs.length} articles
            </p>
          </div>

          {/* Apple Blog Grid */}
          <div className="apple-card-grid-3">
            {filteredBlogs.map((blog, index) => (
              <div 
                key={blog.id} 
                style={{ animationDelay: `${index * 100}ms` }}
                className="animate-fade-in"
              >
                <BlogCard blog={blog} role={role} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apple Empty State */}
      {filteredBlogs.length === 0 && (
        <section className="apple-section">
          <div className="apple-container apple-container-xl">
            <AppleCard variant="elevated" padding="large" className="max-w-md mx-auto text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="apple-h4 mb-4">No articles found</h3>
              <p className="apple-body apple-text-secondary mb-6">
                Try selecting a different topic or view all articles.
              </p>
              <AppleButton
                variant="primary"
                element="link"
                href={`/blogs?role=${role}`}
              >
                View All Articles
              </AppleButton>
            </AppleCard>
          </div>
        </section>
      )}

      {/* Apple Back to Home */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          <div className="text-center">
            <AppleButton
              variant="secondary"
              element="link"
              href={`/?role=${role}`}
            >
              ← Back to Home
            </AppleButton>
          </div>
        </div>
      </section>
    </div>
  );
}
