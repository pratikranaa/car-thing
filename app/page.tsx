import { blogs } from "@/data/blogs";
import Link from "next/link";
import BlogCard from "@/components/BlogCard";

export const dynamic = 'force-dynamic';

type Role = "customer" | "seller";

export default function HomePage({
  searchParams,
}: {
  searchParams: { role?: string };
}) {
  const role: Role = searchParams.role === "seller" ? "seller" : "customer";
  const latestBlogs = blogs[role].slice(0, 3);

  const features = role === "customer" ? [
    { 
      title: "🔒 Trusted Dealers", 
      description: "All our partner dealers are verified and rated by customers",
      icon: "🛡️"
    },
    { 
      title: "💰 Best Prices", 
      description: "Compare prices from multiple dealers to get the best deal",
      icon: "💎"
    },
    { 
      title: "🎯 Expert Support", 
      description: "Our team helps you through every step of the buying process",
      icon: "🚀"
    }
  ] : [
    { 
      title: "🎯 Targeted Leads", 
      description: "Reach qualified buyers actively looking for vehicles",
      icon: "📈"
    },
    { 
      title: "📊 Sales Analytics", 
      description: "Track performance and optimize your sales strategy",
      icon: "⚡"
    },
    { 
      title: "⚡ Fast Setup", 
      description: "Get your inventory online in minutes, not days",
      icon: "🚀"
    }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/10 rounded-full blur-2xl float animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-purple-400/10 rounded-full blur-2xl float animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-pink-400/10 rounded-full blur-xl float animation-delay-4000"></div>

        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-white text-shadow-glass">
              <span className="gradient-text block mb-2">
                {role === "customer" ? "Find Your Perfect" : "Accelerate Your"}
              </span>
              <span className="text-white">
                {role === "customer" ? "Dream Car" : "Auto Business"}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed text-shadow-glass">
              {role === "customer" 
                ? "Experience the future of car buying with our liquid glass interface. Discover thousands of quality vehicles with transparent pricing."
                : "Transform your dealership with cutting-edge technology. Connect with more customers and boost your sales exponentially."}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 pt-8">
              <Link
                href={role === "customer" ? "/search" : "/register"}
                className="liquid-button bg-gradient-to-r from-blue-500/30 to-purple-500/30 hover:from-blue-500/50 hover:to-purple-500/50 text-white px-8 py-4 text-lg font-semibold pulse-glow"
              >
                <span className="flex items-center justify-center gap-2">
                  {role === "customer" ? "🔍 Start Searching" : "🚀 Join Now"}
                </span>
              </Link>
              <Link
                href="/blogs"
                className="liquid-button bg-white/10 hover:bg-white/20 text-white px-8 py-4 text-lg font-semibold border border-white/20 hover:border-white/40"
              >
                <span className="flex items-center justify-center gap-2">
                  📚 Learn More
                </span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-16 max-w-4xl mx-auto">
              {[
                { number: "50K+", label: role === "customer" ? "Happy Customers" : "Cars Sold" },
                { number: "1K+", label: role === "customer" ? "Verified Dealers" : "Active Dealers" },
                { number: "99%", label: "Satisfaction Rate" },
                { number: "24/7", label: "Expert Support" }
              ].map((stat, index) => (
                <div key={index} className="liquid-card p-4 text-center">
                  <div className="text-2xl sm:text-3xl font-bold gradient-text">{stat.number}</div>
                  <div className="text-white/80 text-sm mt-1 text-shadow-glass">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 sm:py-32 relative">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-shadow-glass">
              Why Choose <span className="gradient-text">LiquidAuto</span>?
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto text-shadow-glass">
              {role === "customer" 
                ? "We make car buying transparent, simple, and stress-free with cutting-edge technology"
                : "Join thousands of dealers growing their business with our advanced platform"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <div 
                key={feature.title} 
                className="liquid-card p-8 text-center group hover:scale-105 transform transition-all duration-500"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-4 text-white text-shadow-glass">
                  {feature.title}
                </h3>
                <p className="text-white/80 leading-relaxed text-shadow-glass">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Articles Section */}
      <section className="py-20 sm:py-32 relative">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-16 space-y-6">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-shadow-glass">
              {role === "customer" ? "Latest Buying Tips" : "Business Insights"}
            </h2>
            <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto text-shadow-glass">
              {role === "customer" 
                ? "Expert advice to help you make smart car buying decisions"
                : "Stay ahead with the latest automotive industry trends and strategies"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {latestBlogs.map((blog, index) => (
              <div key={blog.id} style={{ animationDelay: `${index * 150}ms` }}>
                <BlogCard blog={blog} role={role} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href={`/blogs?role=${role}`}
              className="liquid-button bg-gradient-to-r from-purple-500/30 to-pink-500/30 hover:from-purple-500/50 hover:to-pink-500/50 text-white px-8 py-4 text-lg font-semibold"
            >
              <span className="flex items-center justify-center gap-2">
                📖 View All Articles
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10"></div>
        <div className="container mx-auto px-4 sm:px-6 relative">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="liquid-card p-12 sm:p-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-shadow-glass mb-6">
                {role === "customer" ? "Ready to Find Your Dream Car?" : "Ready to Transform Your Business?"}
              </h2>
              <p className="text-lg sm:text-xl text-white/90 mb-8 text-shadow-glass">
                {role === "customer"
                  ? "Join thousands of happy customers who found their perfect vehicle with LiquidAuto's revolutionary platform"
                  : "Join the platform that's helping dealers succeed in the digital age with advanced analytics and AI"}
              </p>
              <Link
                href={role === "customer" ? "/search" : "/register"}
                className="liquid-button bg-gradient-to-r from-white/20 to-white/10 hover:from-white/30 hover:to-white/20 text-white px-10 py-5 text-xl font-bold border border-white/30 hover:border-white/50 pulse-glow"
              >
                <span className="flex items-center justify-center gap-3">
                  {role === "customer" ? "🚗 Start Your Journey" : "🚀 Get Started Today"}
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
