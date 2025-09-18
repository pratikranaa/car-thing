'use client';

import React from 'react';
import AppleCard from './AppleCard';

interface AppleFeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}

const AppleFeatureCard: React.FC<AppleFeatureCardProps> = ({
  icon,
  title,
  description,
  href,
  onClick,
  className = '',
  style,
}) => {
  return (
    <AppleCard
      variant="elevated"
      padding="large"
      element={href ? 'link' : 'div'}
      href={href}
      onClick={onClick}
      className={`apple-feature-card ${className}`}
      style={style}
    >
      <div className="apple-card-icon">
        {icon}
      </div>
      <h3 className="apple-card-title">
        {title}
      </h3>
      <p className="apple-card-description">
        {description}
      </p>
    </AppleCard>
  );
};

export default AppleFeatureCard;