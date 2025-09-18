"use client";

import { useState } from "react";
import Link from "next/link";
import AppleFlowingText from "@/components/AppleFlowingText";
import AppleCard from "@/components/AppleCard";
import AppleButton from "@/components/AppleButton";
import AppleFeatureCard from "@/components/AppleFeatureCard";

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
                Find Your
              </AppleFlowingText>
              <br />
              <AppleFlowingText 
                gradientPreset="purple-pink"
                trigger="scroll"
                animationDuration={3500}
              >
                Perfect Car
              </AppleFlowingText>
            </h1>
            <p className="apple-body-large apple-text-center apple-text-secondary">
              Search through thousands of quality vehicles with our advanced filtering system
            </p>
          </div>
        </div>
      </section>

      {/* Apple Search Interface */}
      <section className="apple-section apple-section-secondary">
        <div className="apple-container apple-container-xl">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Apple Main Search Bar */}
            <AppleCard variant="elevated" padding="large">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search by make, model, or keyword..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full form-input pr-16 text-lg"
                />
                <AppleButton
                  variant="primary"
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 !p-3"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </AppleButton>
              </div>
            </AppleCard>

            {/* Apple Advanced Filters */}
            <AppleCard variant="elevated" padding="large">
              <h2 className="apple-h3 apple-text-center mb-6">
                Advanced{' '}
                <AppleFlowingText 
                  gradientPreset="blue-purple"
                  trigger="scroll"
                  showUnderline={false}
                >
                  Filters
                </AppleFlowingText>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Make */}
                <div>
                  <label className="block apple-body font-medium mb-2">Make</label>
                  <select
                    value={filters.make}
                    onChange={(e) => setFilters({...filters, make: e.target.value})}
                    className="form-input"
                  >
                    <option value="">Any Make</option>
                    {carMakes.map(make => (
                      <option key={make} value={make}>{make}</option>
                    ))}
                  </select>
                </div>

                {/* Year */}
                <div>
                  <label className="block apple-body font-medium mb-2">Year</label>
                  <select
                    value={filters.year}
                    onChange={(e) => setFilters({...filters, year: e.target.value})}
                    className="form-input"
                  >
                    <option value="">Any Year</option>
                    {Array.from({length: 15}, (_, i) => 2024 - i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block apple-body font-medium mb-2">Price Range</label>
                  <select
                    value={filters.priceRange}
                    onChange={(e) => setFilters({...filters, priceRange: e.target.value})}
                    className="form-input"
                  >
                    <option value="">Any Price</option>
                    {priceRanges.map(range => (
                      <option key={range} value={range}>{range}</option>
                    ))}
                  </select>
                </div>

                {/* Mileage */}
                <div>
                  <label className="block apple-body font-medium mb-2">Max Mileage</label>
                  <input
                    type="number"
                    placeholder="e.g. 50000"
                    value={filters.mileage}
                    onChange={(e) => setFilters({...filters, mileage: e.target.value})}
                    className="form-input"
                  />
                </div>

                {/* Fuel Type */}
                <div>
                  <label className="block apple-body font-medium mb-2">Fuel Type</label>
                  <select
                    value={filters.fuelType}
                    onChange={(e) => setFilters({...filters, fuelType: e.target.value})}
                    className="form-input"
                  >
                    <option value="">Any Fuel Type</option>
                    {fuelTypes.map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Search Button */}
                <div className="flex items-end">
                  <AppleButton
                    variant="primary"
                    size="large"
                    className="w-full"
                  >
                    Search Cars
                  </AppleButton>
                </div>
              </div>
            </AppleCard>
          </div>
        </div>
      </section>

      {/* Apple Coming Soon Section */}
      <section className="apple-section">
        <div className="apple-container apple-container-xl">
          <AppleCard variant="glass" padding="large" className="text-center max-w-4xl mx-auto">
            <div className="space-y-6">
              <div className="text-6xl mb-4">🚗</div>
              <h2 className="apple-h2">
                Advanced Search{' '}
                <AppleFlowingText 
                  gradientPreset="purple-pink"
                  trigger="scroll"
                  showUnderline={false}
                >
                  Coming Soon
                </AppleFlowingText>
              </h2>
              <p className="apple-body-large apple-text-secondary max-w-2xl mx-auto">
                We're building an incredible search experience with AI-powered recommendations, 
                360° car views, and instant financing options. Stay tuned!
              </p>
              
              {/* Apple Features Preview */}
              <div className="apple-card-grid-3 mt-12">
                <AppleFeatureCard
                  icon={<div className="text-3xl">🤖</div>}
                  title="AI Recommendations"
                  description="Smart suggestions based on your preferences"
                />
                <AppleFeatureCard
                  icon={<div className="text-3xl">📱</div>}
                  title="Virtual Tours"
                  description="360° interior and exterior views"
                />
                <AppleFeatureCard
                  icon={<div className="text-3xl">💳</div>}
                  title="Instant Financing"
                  description="Get pre-approved in minutes"
                />
              </div>

              <div className="pt-8">
                <AppleButton
                  variant="primary"
                  size="large"
                  element="link"
                  href="/blogs"
                >
                  Read Our Car Buying Tips
                </AppleButton>
              </div>
            </div>
          </AppleCard>
        </div>
      </section>
    </div>
  );
}