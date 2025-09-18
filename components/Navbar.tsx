"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, Suspense, useEffect } from "react";
import AppleFlowingText from "./AppleFlowingText";

const NavbarContent = () => {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "customer";
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <header className={`apple-nav ${isScrolled ? 'apple-nav-scrolled' : ''}`}>
        <nav className="apple-container apple-container-xl">
          <div className="apple-nav-content">
            {/* Apple Logo */}
            <Link href="/" className="apple-logo">
              <AppleFlowingText 
                gradientPreset="blue-purple" 
                trigger="hover"
                showUnderline={false}
                className="apple-logo-text"
              >
                LiquidAuto
              </AppleFlowingText>
            </Link>

            {/* Apple Desktop Navigation */}
            <div className="apple-nav-links">
              <Link href="/" className="apple-nav-link">
                Home
              </Link>
              <Link href="/blogs" className="apple-nav-link">
                Blog
              </Link>
              <Link href="/search" className="apple-nav-link">
                Search Cars
              </Link>
              <Link href="/about" className="apple-nav-link">
                About
              </Link>
              <Link href="/contact" className="apple-nav-link">
                Contact
              </Link>
              
              {/* Apple CTA Button */}
              <Link 
                href={`/?role=${role === 'customer' ? 'seller' : 'customer'}`} 
                className="apple-nav-cta"
              >
                {role === 'customer' ? 'For Dealers' : 'For Customers'}
              </Link>
            </div>

            {/* Apple Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="apple-menu-button"
              aria-label="Toggle menu"
            >
              <div className="apple-hamburger">
                <span className={`apple-hamburger-line ${isMenuOpen ? 'apple-hamburger-line-1-open' : ''}`}></span>
                <span className={`apple-hamburger-line ${isMenuOpen ? 'apple-hamburger-line-2-open' : ''}`}></span>
                <span className={`apple-hamburger-line ${isMenuOpen ? 'apple-hamburger-line-3-open' : ''}`}></span>
              </div>
            </button>
          </div>

          {/* Apple Mobile Navigation */}
          <div className={`apple-mobile-nav ${isMenuOpen ? 'apple-mobile-nav-open' : ''}`}>
            <div className="apple-mobile-nav-content">
              <Link 
                href="/" 
                className="apple-mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                href="/blogs" 
                className="apple-mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Blog
              </Link>
              <Link 
                href="/search" 
                className="apple-mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Search Cars
              </Link>
              <Link 
                href="/about" 
                className="apple-mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                href="/contact" 
                className="apple-mobile-nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link 
                href={`/?role=${role === 'customer' ? 'seller' : 'customer'}`} 
                className="apple-mobile-nav-cta"
                onClick={() => setIsMenuOpen(false)}
              >
                {role === 'customer' ? 'For Dealers' : 'For Customers'}
              </Link>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

const Navbar = () => {
  return (
    <Suspense fallback={
      <header className="apple-nav">
        <nav className="apple-container apple-container-xl">
          <div className="apple-nav-content">
            <div className="apple-logo">
              <div className="apple-logo-text">LiquidAuto</div>
            </div>
            <div className="apple-nav-links">
              <div className="animate-pulse bg-gray-200 h-4 w-16 rounded"></div>
              <div className="animate-pulse bg-gray-200 h-4 w-12 rounded"></div>
              <div className="animate-pulse bg-gray-200 h-4 w-20 rounded"></div>
              <div className="animate-pulse bg-gray-200 h-4 w-16 rounded"></div>
              <div className="animate-pulse bg-gray-200 h-4 w-16 rounded"></div>
              <div className="animate-pulse bg-gray-200 h-8 w-24 rounded-lg"></div>
            </div>
          </div>
        </nav>
      </header>
    }>
      <NavbarContent />
    </Suspense>
  );
};

export default Navbar;
