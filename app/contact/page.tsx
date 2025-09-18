import AppleFlowingText from "@/components/AppleFlowingText";
import AppleCard from "@/components/AppleCard";
import AppleButton from "@/components/AppleButton";
import { 
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon
} from "@heroicons/react/24/outline";

export default function ContactPage() {
  const contactInfo = [
    {
      title: "Email Us",
      description: "Get in touch via email for general inquiries",
      detail: "hello@liquidauto.com",
      icon: EnvelopeIcon,
      href: "mailto:hello@liquidauto.com"
    },
    {
      title: "Call Us",
      description: "Speak with our team during business hours",
      detail: "+1 (555) 123-4567",
      icon: PhoneIcon,
      href: "tel:+15551234567"
    },
    {
      title: "Visit Us",
      description: "Our headquarters in the heart of the city",
      detail: "123 Innovation Drive, Tech City, TC 12345",
      icon: MapPinIcon,
      href: "https://maps.google.com"
    },
    {
      title: "Business Hours",
      description: "We're here to help during these hours",
      detail: "Mon-Fri: 9AM-6PM PST",
      icon: ClockIcon,
      href: null
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Apple Hero Section */}
      <section className="apple-hero-section" style={{ minHeight: '60vh' }}>
        <div className="apple-container apple-container-xl">
          <div className="apple-hero-content">
            <div className="apple-hero-heading">
              <h1 className="apple-display-large apple-text-center">
                <AppleFlowingText 
                  gradientPreset="blue-purple"
                  trigger="scroll"
                  animationDuration={4000}
                >
                  Get in
                </AppleFlowingText>{' '}
                <AppleFlowingText 
                  gradientPreset="purple-pink"
                  trigger="scroll"
                  animationDuration={3500}
                >
                  Touch
                </AppleFlowingText>
              </h1>
            </div>

            <div className="apple-hero-subtitle">
              <p className="apple-body-large apple-text-center">
                Have questions? Need support? Want to partner with us? 
                We'd love to hear from you and help you succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          <div className="apple-card-grid-2">
            {contactInfo.map((info, index) => (
              <AppleCard
                key={info.title}
                variant="elevated"
                padding="large"
                element={info.href ? "link" : "div"}
                href={info.href || undefined}
                className="animate-fade-in text-center"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-12 h-12 mx-auto mb-6 text-blue-600">
                  <info.icon className="w-full h-full" />
                </div>
                <h3 className="apple-h4 mb-3">{info.title}</h3>
                <p className="apple-body apple-text-secondary mb-4">{info.description}</p>
                <p className="apple-body font-medium">{info.detail}</p>
              </AppleCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="apple-section apple-section-secondary">
        <div className="apple-container apple-container-xl">
          <div className="apple-section-header">
            <h2 className="apple-h2 apple-text-center">
              Send us a{' '}
              <AppleFlowingText 
                gradientPreset="blue-purple"
                trigger="scroll"
                showUnderline={false}
              >
                Message
              </AppleFlowingText>
            </h2>
            <p className="apple-body-large apple-text-center apple-text-secondary">
              Fill out the form below and we'll get back to you within 24 hours.
            </p>
          </div>

          <AppleCard variant="elevated" padding="large" className="max-w-2xl mx-auto">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="firstName" className="block apple-body font-medium mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    className="form-input"
                    placeholder="John"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="lastName" className="block apple-body font-medium mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    className="form-input"
                    placeholder="Doe"
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block apple-body font-medium mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="subject" className="block apple-body font-medium mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="form-input"
                  required
                >
                  <option value="">Select a subject</option>
                  <option value="general">General Inquiry</option>
                  <option value="support">Customer Support</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="feedback">Feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block apple-body font-medium mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  className="form-input resize-none"
                  placeholder="Tell us how we can help you..."
                  required
                ></textarea>
              </div>

              <div className="text-center">
                <AppleButton
                  variant="primary"
                  size="large"
                  type="submit"
                  className="w-full md:w-auto"
                >
                  Send Message
                </AppleButton>
              </div>
            </form>
          </AppleCard>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          <div className="apple-section-header">
            <h2 className="apple-h2 apple-text-center">
              Frequently Asked{' '}
              <AppleFlowingText 
                gradientPreset="purple-pink"
                trigger="scroll"
                showUnderline={false}
              >
                Questions
              </AppleFlowingText>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto space-y-4">
            {[
              {
                question: "How do I list my vehicle for sale?",
                answer: "If you're a verified dealer, you can list vehicles through your dealer dashboard. Individual sellers can contact us for listing options."
              },
              {
                question: "Are all dealers on your platform verified?",
                answer: "Yes, we thoroughly vet all dealer partners through background checks, license verification, and customer reviews."
              },
              {
                question: "What fees do you charge?",
                answer: "We offer transparent pricing with no hidden fees. Contact us for detailed pricing information based on your needs."
              },
              {
                question: "Do you offer financing options?",
                answer: "We partner with leading financial institutions to offer competitive financing options for qualified buyers."
              }
            ].map((faq, index) => (
              <AppleCard
                key={index}
                variant="outlined"
                padding="large"
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <h3 className="apple-h5 mb-3">{faq.question}</h3>
                <p className="apple-body apple-text-secondary">{faq.answer}</p>
              </AppleCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}