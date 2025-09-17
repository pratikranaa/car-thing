"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, Suspense } from "react";

const NavbarContent = () => {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "customer";
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="nav-glass border-b border-white/10">
      <nav className="container mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="text-2xl sm:text-3xl font-bold gradient-text hover:scale-105 transition-transform duration-300">
            LiquidAuto
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              href="/" 
              className={`text-white/80 hover:text-white transition-all duration-300 hover:scale-105 text-shadow-glass ${
                role === 'customer' ? 'text-white font-semibold' : ''
              }`}
            >
              Home
            </Link>
            <Link 
              href="/blogs" 
              className="text-white/80 hover:text-white transition-all duration-300 hover:scale-105 text-shadow-glass"
            >
              Blogs
            </Link>
            <Link 
              href="/search" 
              className="text-white/80 hover:text-white transition-all duration-300 hover:scale-105 text-shadow-glass"
            >
              Search
            </Link>
            
            {/* Role Toggle Button */}
            <Link 
              href={`/?role=${role === 'customer' ? 'seller' : 'customer'}`} 
              className={`liquid-button text-white font-medium transition-all duration-300 hover:scale-105 ${
                role === 'seller' 
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 hover:from-blue-500/30 hover:to-purple-500/30' 
                  : 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 hover:from-purple-500/30 hover:to-pink-500/30'
              }`}
            >
              {role === 'customer' ? '🚗 For Sellers' : '👤 For Customers'}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden liquid-button p-2"
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center">
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-0.5'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm my-0.5 ${isMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
              <span className={`bg-white block transition-all duration-300 ease-out h-0.5 w-6 rounded-sm ${isMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-0.5'}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isMenuOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          <div className="pt-4 pb-2 space-y-3">
            <Link 
              href="/" 
              className="block text-white/80 hover:text-white transition-colors py-2 text-shadow-glass"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link 
              href="/blogs" 
              className="block text-white/80 hover:text-white transition-colors py-2 text-shadow-glass"
              onClick={() => setIsMenuOpen(false)}
            >
              Blogs
            </Link>
            <Link 
              href="/search" 
              className="block text-white/80 hover:text-white transition-colors py-2 text-shadow-glass"
              onClick={() => setIsMenuOpen(false)}
            >
              Search
            </Link>
            <Link 
              href={`/?role=${role === 'customer' ? 'seller' : 'customer'}`} 
              className="block liquid-button text-center mt-4 text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              {role === 'customer' ? '🚗 For Sellers' : '👤 For Customers'}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

const Navbar = () => {
  return (
    <Suspense fallback={
      <header className="nav-glass border-b border-white/10">
        <nav className="container mx-auto px-4 sm:px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/" className="text-2xl sm:text-3xl font-bold gradient-text">
              LiquidAuto
            </Link>
            <div className="hidden md:flex items-center space-x-8">
              <div className="animate-pulse bg-white/20 h-4 w-16 rounded"></div>
              <div className="animate-pulse bg-white/20 h-4 w-16 rounded"></div>
              <div className="animate-pulse bg-white/20 h-4 w-16 rounded"></div>
              <div className="animate-pulse bg-white/20 h-8 w-24 rounded-full"></div>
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
