'use client';

import React from 'react';

interface AppleGradientTextProps {
  children: React.ReactNode;
  gradient?: 'blue-purple' | 'purple-pink' | 'pink-orange' | 'blue-cyan' | 'rainbow';
  animated?: boolean;
  className?: string;
}

const AppleGradientText: React.FC<AppleGradientTextProps> = ({
  children,
  gradient = 'blue-purple',
  animated = false,
  className = '',
}) => {
  const gradientClasses = {
    'blue-purple': 'apple-gradient-bg-blue-purple',
    'purple-pink': 'apple-gradient-bg-purple-pink',
    'pink-orange': 'apple-gradient-bg-pink-orange',
    'blue-cyan': 'apple-gradient-bg-blue-cyan',
    'rainbow': 'apple-flow-bg-1',
  };

  const baseClasses = 'apple-gradient-text';
  const animationClass = animated ? 'animate-text-gradient-flow' : '';
  const gradientClass = gradientClasses[gradient];

  return (
    <span 
      className={`${baseClasses} ${gradientClass} ${animationClass} ${className}`}
      style={{
        backgroundSize: animated ? '400% 100%' : '100% 100%',
      }}
    >
      {children}
    </span>
  );
};

export default AppleGradientText;