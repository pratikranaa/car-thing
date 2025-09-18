import AppleFlowingText from "@/components/AppleFlowingText";
import AppleCard from "@/components/AppleCard";
import AppleFeatureCard from "@/components/AppleFeatureCard";
import AppleCTAButton from "@/components/AppleCTAButton";
import { 
  UserGroupIcon,
  ShieldCheckIcon,
  TrophyIcon,
  HeartIcon,
  RocketLaunchIcon,
  GlobeAltIcon
} from "@heroicons/react/24/outline";

export default function AboutPage() {
  const values = [
    {
      title: "Trust & Transparency",
      description: "We believe in honest, transparent dealings with every customer and dealer partner.",
      icon: ShieldCheckIcon
    },
    {
      title: "Innovation First",
      description: "Constantly pushing boundaries to deliver cutting-edge automotive technology solutions.",
      icon: RocketLaunchIcon
    },
    {
      title: "Customer Success",
      description: "Your success is our success. We're committed to helping you achieve your automotive goals.",
      icon: TrophyIcon
    },
    {
      title: "Community Impact",
      description: "Building stronger communities through better automotive experiences and relationships.",
      icon: HeartIcon
    },
    {
      title: "Global Vision",
      description: "Connecting automotive markets worldwide with seamless, technology-driven solutions.",
      icon: GlobeAltIcon
    },
    {
      title: "Team Excellence",
      description: "Our diverse team of experts brings decades of automotive and technology experience.",
      icon: UserGroupIcon
    }
  ];

  const stats = [
    { number: "2019", label: "Founded" },
    { number: "50K+", label: "Happy Customers" },
    { number: "1K+", label: "Dealer Partners" },
    { number: "25+", label: "Team Members" }
  ];

  return (
    <div className="min-h-screen">
      {/* Apple Hero Section */}
      <section className="apple-hero-section" style={{ minHeight: '70vh' }}>
        <div className="apple-container apple-container-xl">
          <div className="apple-hero-content">
            <div className="apple-hero-heading">
              <h1 className="apple-display-large apple-text-center">
                <AppleFlowingText 
                  gradientPreset="blue-purple"
                  trigger="scroll"
                  animationDuration={4000}
                >
                  About
                </AppleFlowingText>{' '}
                <AppleFlowingText 
                  gradientPreset="purple-pink"
                  trigger="scroll"
                  animationDuration={3500}
                >
                  LiquidAuto
                </AppleFlowingText>
              </h1>
            </div>

            <div className="apple-hero-subtitle">
              <p className="apple-body-large apple-text-center">
                We're revolutionizing the automotive marketplace with cutting-edge technology, 
                transparent processes, and a commitment to connecting the right people with the right vehicles.
              </p>
            </div>

            <div className="apple-hero-stats">
              {stats.map((stat, index) => (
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

      {/* Mission Section */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          <div className="apple-section-header">
            <h2 className="apple-h2 apple-text-center">
              Our{' '}
              <AppleFlowingText 
                gradientPreset="blue-purple"
                trigger="scroll"
                showUnderline={false}
              >
                Mission
              </AppleFlowingText>
            </h2>
            <p className="apple-body-large apple-text-center apple-text-secondary">
              To create the most trusted, transparent, and efficient automotive marketplace 
              that empowers both buyers and sellers with technology-driven solutions.
            </p>
          </div>

          <AppleCard variant="elevated" padding="large" className="max-w-4xl mx-auto">
            <div className="text-center space-y-6">
              <h3 className="apple-h3">Transforming Automotive Commerce</h3>
              <p className="apple-body">
                At LiquidAuto, we believe that buying and selling vehicles should be as seamless 
                as any other modern digital experience. Our platform combines advanced analytics, 
                verified dealer networks, and intuitive design to create an automotive marketplace 
                that works for everyone.
              </p>
              <p className="apple-body">
                Whether you're a customer searching for your dream car or a dealer looking to 
                expand your reach, we provide the tools, insights, and connections you need to succeed.
              </p>
            </div>
          </AppleCard>
        </div>
      </section>

      {/* Values Section */}
      <section className="apple-section apple-section-secondary">
        <div className="apple-container apple-container-xl">
          <div className="apple-section-header">
            <h2 className="apple-h2 apple-text-center">
              Our{' '}
              <AppleFlowingText 
                gradientPreset="purple-pink"
                trigger="scroll"
                showUnderline={false}
              >
                Values
              </AppleFlowingText>
            </h2>
            <p className="apple-body-large apple-text-center apple-text-secondary">
              The principles that guide everything we do and every decision we make.
            </p>
          </div>

          <div className="apple-card-grid-3">
            {values.map((value, index) => (
              <AppleFeatureCard
                key={value.title}
                icon={<value.icon className="w-full h-full" />}
                title={value.title}
                description={value.description}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          <AppleCard variant="glass" padding="large" className="max-w-4xl mx-auto text-center">
            <h2 className="apple-h2 mb-6">
              Ready to{' '}
              <AppleFlowingText 
                gradientPreset="blue-purple"
                trigger="scroll"
                showUnderline={false}
              >
                Get Started
              </AppleFlowingText>
              ?
            </h2>
            <p className="apple-body-large apple-text-secondary mb-8">
              Join thousands of satisfied customers and dealers who trust LiquidAuto 
              for their automotive needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <AppleCTAButton href="/search" size="large">
                Browse Vehicles
              </AppleCTAButton>
              <AppleCTAButton href="/contact" size="large">
                Contact Us
              </AppleCTAButton>
            </div>
          </AppleCard>
        </div>
      </section>
    </div>
  );
}