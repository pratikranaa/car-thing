'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useState, Suspense } from 'react';

const FooterContent = () => {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'customer';
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log('Subscribing:', email);
    setEmail('');
  };

  return (
    <footer className="apple-section apple-section-secondary" style={{ 
      borderTop: '1px solid var(--apple-border-primary)',
      marginTop: 'var(--apple-spacing-5xl)'
    }}>
      <div className="apple-container apple-container-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href={`/?role=${role}`} className="block">
              <h3 className="apple-h4" style={{ color: 'var(--apple-text-primary)' }}>
                LiquidAuto
              </h3>
            </Link>
            <p className="apple-body-small">
              Your trusted partner in the automotive marketplace. 
              We make car buying and selling transparent, simple, and rewarding.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3" style={{ color: 'var(--apple-text-secondary)' }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <span className="apple-body-small">1-800-LIQUID-AUTO</span>
              </div>
              <div className="flex items-center gap-3" style={{ color: 'var(--apple-text-secondary)' }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className="apple-body-small">hello@liquidauto.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="apple-h5">
              {role === 'customer' ? 'For Buyers' : 'For Dealers'}
            </h4>
            <ul className="space-y-3">
              {(role === 'customer' ? [
                { name: 'Search Cars', path: '/search' },
                { name: 'Financing', path: '/financing' },
                { name: 'Insurance', path: '/insurance' },
                { name: 'Trade-In', path: '/trade-in' }
              ] : [
                { name: 'List Your Cars', path: '/list' },
                { name: 'Analytics', path: '/analytics' },
                { name: 'Marketing Tools', path: '/marketing' },
                { name: 'Business Support', path: '/support' }
              ]).map((item) => (
                <li key={item.name}>
                  <Link 
                    href={`${item.path}?role=${role}`} 
                    className="apple-body-small transition-colors duration-200"
                    style={{ color: 'var(--apple-text-secondary)' }}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="apple-h5">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'Blog', path: '/blogs' },
                { name: 'Search', path: '/search' },
                { name: 'Contact', path: '/contact' }
              ].map((link) => (
                <li key={link.name}>
                  <Link 
                    href={`${link.path}?role=${role}`} 
                    className="apple-body-small transition-colors duration-200"
                    style={{ color: 'var(--apple-text-secondary)' }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-6">
            <h4 className="apple-h5">Stay Connected</h4>
            <p className="apple-body-small">
              Get the latest updates, tips, and exclusive offers delivered to your inbox.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="form-input"
                  required
                />
              </div>
              <button 
                type="submit"
                className="w-full apple-button apple-button-primary apple-button-medium"
              >
                Subscribe
              </button>
            </form>
            
            {/* Social Links */}
            <div className="flex gap-3 pt-2">
              {[
                { icon: 'Facebook', name: 'Facebook' },
                { icon: 'Twitter', name: 'Twitter' },
                { icon: 'Instagram', name: 'Instagram' },
                { icon: 'LinkedIn', name: 'LinkedIn' }
              ].map((social) => (
                <button
                  key={social.name}
                  className="apple-button apple-button-secondary apple-button-small"
                  title={social.name}
                >
                  <span className="text-sm font-medium">{social.icon}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8" style={{ borderTop: '1px solid var(--apple-border-primary)' }}>
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-6 lg:space-y-0">
            <div className="text-center lg:text-left">
              <p className="apple-caption">
                © 2025 LiquidAuto. All rights reserved. Made with ❤️ for car enthusiasts.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { name: 'Privacy Policy', path: '/privacy' },
                { name: 'Terms of Service', path: '/terms' },
                { name: 'Cookie Policy', path: '/cookies' }
              ].map((item) => (
                <Link 
                  key={item.name} 
                  href={item.path} 
                  className="apple-caption transition-colors duration-200"
                  style={{ color: 'var(--apple-text-tertiary)' }}
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

const Footer = () => {
  return (
    <Suspense fallback={
      <footer className="apple-section apple-section-secondary" style={{ 
        borderTop: '1px solid var(--apple-border-primary)',
        marginTop: 'var(--apple-spacing-5xl)'
      }}>
        <div className="apple-container apple-container-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-4">
                <div className="animate-pulse bg-gray-200 h-6 w-32 rounded"></div>
                <div className="space-y-2">
                  <div className="animate-pulse bg-gray-100 h-4 w-24 rounded"></div>
                  <div className="animate-pulse bg-gray-100 h-4 w-28 rounded"></div>
                  <div className="animate-pulse bg-gray-100 h-4 w-20 rounded"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </footer>
    }>
      <FooterContent />
    </Suspense>
  );
};

export default Footer;
