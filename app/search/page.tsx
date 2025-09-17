"use client";

import { useState } from "react";
import Link from "next/link";

export const dynamic = 'force-dynamic';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    make: "",
    model: "",
    year: "",
    priceRange: "",
    mileage: "",
    fuelType: ""
  });

  const carMakes = ["Toyota", "Honda", "Ford", "BMW", "Mercedes", "Audi", "Volkswagen", "Nissan"];
  const fuelTypes = ["Gasoline", "Hybrid", "Electric", "Diesel"];
  const priceRanges = ["Under $10k", "$10k-$20k", "$20k-$30k", "$30k-$50k", "$50k+"];

  return (
    <div className="min-h-screen py-12 sm:py-20">
      {/* Floating Background Elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-blue-400/5 rounded-full blur-2xl float"></div>
      <div className="absolute bottom-40 right-20 w-40 h-40 bg-purple-400/5 rounded-full blur-2xl float animation-delay-2000"></div>

      <div className="container mx-auto px-4 sm:px-6 relative">
        {/* Header */}
        <div className="text-center mb-16 space-y-6">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white text-shadow-glass">
            <span className="gradient-text">Find Your</span>
            <span className="block mt-2">Perfect Car</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/80 max-w-3xl mx-auto text-shadow-glass">
            Search through thousands of quality vehicles with our advanced filtering system
          </p>
        </div>

        {/* Search Interface */}
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Main Search Bar */}
          <div className="liquid-card p-6 sm:p-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by make, model, or keyword..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full glass rounded-2xl px-6 py-4 text-white placeholder-white/60 text-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 border border-white/20 focus:border-white/40"
              />
              <button className="absolute right-3 top-1/2 transform -translate-y-1/2 liquid-button bg-gradient-to-r from-blue-500/30 to-purple-500/30 hover:from-blue-500/50 hover:to-purple-500/50 p-3 rounded-xl">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="liquid-card p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-white mb-6 text-shadow-glass">Advanced Filters</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Make */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 text-shadow-glass">Make</label>
                <select
                  value={filters.make}
                  onChange={(e) => setFilters({...filters, make: e.target.value})}
                  className="w-full glass rounded-xl px-4 py-3 text-white bg-white/10 border border-white/20 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="">Any Make</option>
                  {carMakes.map(make => (
                    <option key={make} value={make} className="bg-gray-800">{make}</option>
                  ))}
                </select>
              </div>

              {/* Year */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 text-shadow-glass">Year</label>
                <select
                  value={filters.year}
                  onChange={(e) => setFilters({...filters, year: e.target.value})}
                  className="w-full glass rounded-xl px-4 py-3 text-white bg-white/10 border border-white/20 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="">Any Year</option>
                  {Array.from({length: 15}, (_, i) => 2024 - i).map(year => (
                    <option key={year} value={year} className="bg-gray-800">{year}</option>
                  ))}
                </select>
              </div>

              {/* Price Range */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 text-shadow-glass">Price Range</label>
                <select
                  value={filters.priceRange}
                  onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                  className="w-full glass rounded-xl px-4 py-3 text-white bg-white/10 border border-white/20 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="">Any Price</option>
                  {priceRanges.map(range => (
                    <option key={range} value={range} className="bg-gray-800">{range}</option>
                  ))}
                </select>
              </div>

              {/* Mileage */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 text-shadow-glass">Max Mileage</label>
                <input
                  type="number"
                  placeholder="e.g. 50000"
                  value={filters.mileage}
                  onChange={(e) => setFilters({...filters, mileage: e.target.value})}
                  className="w-full glass rounded-xl px-4 py-3 text-white placeholder-white/60 bg-white/10 border border-white/20 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                />
              </div>

              {/* Fuel Type */}
              <div>
                <label className="block text-white/80 text-sm font-medium mb-2 text-shadow-glass">Fuel Type</label>
                <select
                  value={filters.fuelType}
                  onChange={(e) => setFilters({...filters, fuelType: e.target.value})}
                  className="w-full glass rounded-xl px-4 py-3 text-white bg-white/10 border border-white/20 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                >
                  <option value="">Any Fuel Type</option>
                  {fuelTypes.map(type => (
                    <option key={type} value={type} className="bg-gray-800">{type}</option>
                  ))}
                </select>
              </div>

              {/* Search Button */}
              <div className="flex items-end">
                <button className="w-full liquid-button bg-gradient-to-r from-blue-500/30 to-purple-500/30 hover:from-blue-500/50 hover:to-purple-500/50 text-white py-3 font-semibold">
                  🔍 Search Cars
                </button>
              </div>
            </div>
          </div>

          {/* Coming Soon Section */}
          <div className="liquid-card p-12 text-center">
            <div className="space-y-6">
              <div className="text-6xl mb-4">🚗</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white text-shadow-glass">
                Advanced Search Coming Soon
              </h2>
              <p className="text-white/80 text-lg max-w-2xl mx-auto text-shadow-glass">
                We're building an incredible search experience with AI-powered recommendations, 
                360° car views, and instant financing options. Stay tuned!
              </p>
              
              {/* Features Preview */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12">
                <div className="glass-dark p-6 rounded-xl">
                  <div className="text-3xl mb-3">🤖</div>
                  <h3 className="font-semibold text-white mb-2">AI Recommendations</h3>
                  <p className="text-white/70 text-sm">Smart suggestions based on your preferences</p>
                </div>
                <div className="glass-dark p-6 rounded-xl">
                  <div className="text-3xl mb-3">📱</div>
                  <h3 className="font-semibold text-white mb-2">Virtual Tours</h3>
                  <p className="text-white/70 text-sm">360° interior and exterior views</p>
                </div>
                <div className="glass-dark p-6 rounded-xl">
                  <div className="text-3xl mb-3">💳</div>
                  <h3 className="font-semibold text-white mb-2">Instant Financing</h3>
                  <p className="text-white/70 text-sm">Get pre-approved in minutes</p>
                </div>
              </div>

              <div className="pt-8">
                <Link
                  href="/blogs"
                  className="liquid-button bg-gradient-to-r from-purple-500/30 to-pink-500/30 hover:from-purple-500/50 hover:to-pink-500/50 text-white px-8 py-4 font-semibold"
                >
                  📚 Read Our Car Buying Tips
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}