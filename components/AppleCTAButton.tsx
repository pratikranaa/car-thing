'use client';

import React from 'react';
import AppleButton from './AppleButton';
import AppleFlowingText from './AppleFlowingText';

interface AppleCTAButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  size?: 'medium' | 'large';
  flowingText?: boolean;
  gradient?: 'blue-purple' | 'purple-pink' | 'pink-orange';
  className?: string;
}

const AppleCTAButton: React.FC<AppleCTAButtonProps> = ({
  children,
  href,
  onClick,
  size = 'large',
  flowingText = false,
  gradient = 'blue-purple',
  className = '',
}) => {
  return (
    <AppleButton
      variant="primary"
      size={size}
      element={href ? 'link' : 'button'}
      href={href}
      onClick={onClick}
      className={`apple-cta-button ${className}`}
    >
      {children}
    </AppleButton>
  );
};

export default AppleCTAButton;