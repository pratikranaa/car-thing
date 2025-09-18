import { blogs } from "@/data/blogs";
import Link from "next/link";
import BlogCard from "@/components/BlogCard";
import AppleFlowingText from "@/components/AppleFlowingText";
import AppleCTAButton from "@/components/AppleCTAButton";
import AppleCard from "@/components/AppleCard";
import AppleFeatureCard from "@/components/AppleFeatureCard";
import AppleButton from "@/components/AppleButton";
import { 
  ShieldCheckIcon, 
  CurrencyDollarIcon, 
  ChatBubbleLeftRightIcon,
  ChartBarIcon,
  PresentationChartLineIcon,
  BoltIcon
} from "@heroicons/react/24/outline";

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
      title: "Trusted Dealers", 
      description: "All our partner dealers are verified and rated by customers",
      icon: ShieldCheckIcon
    },
    { 
      title: "Best Prices", 
      description: "Compare prices from multiple dealers to get the best deal",
      icon: CurrencyDollarIcon
    },
    { 
      title: "Expert Support", 
      description: "Our team helps you through every step of the buying process",
      icon: ChatBubbleLeftRightIcon
    }
  ] : [
    { 
      title: "Targeted Leads", 
      description: "Reach qualified buyers actively looking for vehicles",
      icon: ChartBarIcon
    },
    { 
      title: "Sales Analytics", 
      description: "Track performance and optimize your sales strategy",
      icon: PresentationChartLineIcon
    },
    { 
      title: "Fast Setup", 
      description: "Get your inventory online in minutes, not days",
      icon: BoltIcon
    }
  ];

  return (
    <div className="space-y-0">
      {/* Apple Hero Section */}
      <section className="apple-hero-section">
        <div className="apple-container apple-container-xl">
          <div className="apple-hero-content">
            {/* Apple Main Heading with Flowing Effects */}
            <div className="apple-hero-heading">
              <h1 className="apple-display-large apple-text-center">
                <AppleFlowingText 
                  gradientPreset="blue-purple"
                  trigger="scroll"
                  animationDuration={4000}
                  className="apple-hero-primary-text"
                >
                  {role === "customer" ? "Find Your Perfect" : "Accelerate Your"}
                </AppleFlowingText>
                <br />
                <AppleFlowingText 
                  gradientPreset="purple-pink"
                  trigger="scroll"
                  animationDuration={3500}
                  className="apple-hero-secondary-text"
                >
                  {role === "customer" ? "Dream Car" : "Auto Business"}
                </AppleFlowingText>
              </h1>
            </div>

            {/* Apple Subtitle */}
            <div className="apple-hero-subtitle">
              <p className="apple-body-large apple-text-center">
                {role === "customer" 
                  ? "Discover thousands of quality vehicles with transparent pricing. Connect with trusted dealers and find your perfect match."
                  : "Transform your dealership with cutting-edge technology. Connect with more customers and boost your sales exponentially."}
              </p>
            </div>

            {/* Apple CTA Buttons */}
            <div className="apple-hero-actions">
              <AppleCTAButton
                href={role === "customer" ? "/search" : "/register"}
                size="large"
                flowingText={true}
                gradient="blue-purple"
              >
                {role === "customer" ? "Start Searching" : "Join Now"}
              </AppleCTAButton>
              <AppleCTAButton
                href="/blogs"
                size="large"
                flowingText={false}
              >
                Learn More
              </AppleCTAButton>
            </div>

            {/* Apple Stats Grid */}
            <div className="apple-hero-stats">
              {[
                { number: "50K+", label: role === "customer" ? "Happy Customers" : "Cars Sold" },
                { number: "1K+", label: role === "customer" ? "Verified Dealers" : "Active Dealers" },
                { number: "99%", label: "Satisfaction Rate" },
                { number: "24/7", label: "Expert Support" }
              ].map((stat, index) => (
                <AppleCard 
                  key={index} 
                  variant="glass" 
                  padding="medium"
                  className="apple-stat-card animate-fade-in" 
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="apple-stat-number">
                    <AppleFlowingText 
                      gradientPreset="blue-cyan"
                      trigger="scroll"
                      animationDuration={2000 + index * 200}
                      showUnderline={false}
                    >
                      {stat.number}
                    </AppleFlowingText>
                  </div>
                  <div className="apple-stat-label">{stat.label}</div>
                </AppleCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Apple Features Section */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          <div className="apple-section-header">
            <h2 className="apple-h2 apple-text-center">
              Why Choose{' '}
              <AppleFlowingText 
                gradientPreset="blue-purple"
                trigger="scroll"
                showUnderline={false}
              >
                LiquidAuto
              </AppleFlowingText>
              ?
            </h2>
            <p className="apple-body-large apple-text-center apple-text-secondary">
              {role === "customer" 
                ? "We make car buying transparent, simple, and stress-free with cutting-edge technology"
                : "Join thousands of dealers growing their business with our advanced platform"}
            </p>
          </div>

          <div className="apple-card-grid-3">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <AppleFeatureCard
                  key={feature.title}
                  icon={<IconComponent className="w-full h-full" />}
                  title={feature.title}
                  description={feature.description}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 150}ms` }}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Apple Latest Articles Section */}
      <section className="apple-section apple-section-secondary">
        <div className="apple-container apple-container-xl">
          <div className="apple-section-header">
            <h2 className="apple-h2 apple-text-center">
              {role === "customer" ? (
                <>
                  Latest{' '}
                  <AppleFlowingText 
                    gradientPreset="blue-purple"
                    trigger="scroll"
                    showUnderline={false}
                  >
                    Buying Tips
                  </AppleFlowingText>
                </>
              ) : (
                <>
                  Business{' '}
                  <AppleFlowingText 
                    gradientPreset="blue-purple"
                    trigger="scroll"
                    showUnderline={false}
                  >
                    Insights
                  </AppleFlowingText>
                </>
              )}
            </h2>
            <p className="apple-body-large apple-text-center apple-text-secondary">
              {role === "customer" 
                ? "Expert advice to help you make smart car buying decisions"
                : "Stay ahead with the latest automotive industry trends and strategies"}
            </p>
          </div>

          <div className="apple-card-grid-3">
            {latestBlogs.map((blog, index) => (
              <div key={blog.id} className="animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <BlogCard blog={blog} role={role} />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <AppleCTAButton
              href={`/blogs?role=${role}`}
              size="large"
            >
              View All Articles
            </AppleCTAButton>
          </div>
        </div>
      </section>

      {/* Apple CTA Section */}
      <section className="apple-section" style={{ background: 'var(--apple-gradient-blue-purple)' }}>
        <div className="apple-container apple-container-xl">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="apple-h2 text-white mb-6">
              {role === "customer" ? "Ready to Find Your Dream Car?" : "Ready to Transform Your Business?"}
            </h2>
            <p className="apple-body-large mb-8 max-w-3xl mx-auto" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              {role === "customer"
                ? "Join thousands of happy customers who found their perfect vehicle with LiquidAuto's trusted platform"
                : "Join the platform that's helping dealers succeed in the digital age with advanced analytics and insights"}
            </p>
            <AppleButton
              variant="secondary"
              size="large"
              element="link"
              href={role === "customer" ? "/search" : "/register"}
              className="bg-white text-blue-600 hover:bg-gray-50"
            >
              {role === "customer" ? "Start Your Journey" : "Get Started Today"}
            </AppleButton>
          </div>
        </div>
      </section>
    </div>
  );
}
