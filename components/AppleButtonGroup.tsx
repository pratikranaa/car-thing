'use client';

import React from 'react';

interface AppleButtonGroupProps {
  children: React.ReactNode;
  className?: string;
}

const AppleButtonGroup: React.FC<AppleButtonGroupProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`apple-button-group ${className}`}>
      {children}
    </div>
  );
};

export default AppleButtonGroup;