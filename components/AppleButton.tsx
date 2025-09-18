'use client';

import React from 'react';
import Link from 'next/link';

type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost';
type ButtonSize = 'small' | 'medium' | 'large';
type ButtonElement = 'button' | 'link';

interface AppleButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  element?: ButtonElement;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const AppleButton: React.FC<AppleButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  element = 'button',
  href,
  onClick,
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  type = 'button',
}) => {
  const baseClasses = 'apple-button';
  const variantClass = `apple-button-${variant}`;
  const sizeClass = `apple-button-${size}`;
  const fullWidthClass = fullWidth ? 'apple-button-full-width' : '';
  const disabledClass = disabled || loading ? 'apple-button-disabled' : '';
  const loadingClass = loading ? 'apple-button-loading' : '';

  const allClasses = [
    baseClasses,
    variantClass,
    sizeClass,
    fullWidthClass,
    disabledClass,
    loadingClass,
    className
  ].filter(Boolean).join(' ');

  const content = (
    <>
      {loading && (
        <div className="apple-button-spinner">
          <div className="apple-spinner"></div>
        </div>
      )}
      {icon && iconPosition === 'left' && !loading && (
        <span className="apple-button-icon apple-button-icon-left">
          {icon}
        </span>
      )}
      <span className={`apple-button-text ${loading ? 'apple-button-text-loading' : ''}`}>
        {children}
      </span>
      {icon && iconPosition === 'right' && !loading && (
        <span className="apple-button-icon apple-button-icon-right">
          {icon}
        </span>
      )}
    </>
  );

  if (element === 'link' && href) {
    return (
      <Link
        href={href}
        className={allClasses}
        onClick={onClick}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={allClasses}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {content}
    </button>
  );
};

export default AppleButton;