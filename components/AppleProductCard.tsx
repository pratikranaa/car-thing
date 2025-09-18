'use client';

import React from 'react';
import AppleCard from './AppleCard';

interface AppleProductCardProps {
  title: string;
  price: string;
  image?: string;
  specs?: string[];
  description?: string;
  href: string;
  className?: string;
}

const AppleProductCard: React.FC<AppleProductCardProps> = ({
  title,
  price,
  image,
  specs = [],
  description,
  href,
  className = '',
}) => {
  return (
    <AppleCard
      variant="elevated"
      padding="large"
      element="link"
      href={href}
      className={`apple-product-card ${className}`}
    >
      {image && (
        <img 
          src={image} 
          alt={title}
          className="apple-card-image"
        />
      )}
      <div className="apple-card-price">
        {price}
      </div>
      <h3 className="apple-card-title">
        {title}
      </h3>
      {description && (
        <p className="apple-card-description">
          {description}
        </p>
      )}
      {specs.length > 0 && (
        <div className="apple-card-specs">
          {specs.map((spec, index) => (
            <span key={index} className="apple-card-spec">
              {spec}
            </span>
          ))}
        </div>
      )}
    </AppleCard>
  );
};

export default AppleProductCard;