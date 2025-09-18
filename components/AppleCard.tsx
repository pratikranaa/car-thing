'use client';

import React from 'react';
import Link from 'next/link';

type CardVariant = 'elevated' | 'flat' | 'outlined' | 'glass';
type CardPadding = 'none' | 'small' | 'medium' | 'large';
type CardElement = 'div' | 'article' | 'section' | 'link';

interface AppleCardProps {
  children: React.ReactNode;
  variant?: CardVariant;
  padding?: CardPadding;
  element?: CardElement;
  href?: string;
  onClick?: () => void;
  hoverable?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const AppleCard: React.FC<AppleCardProps> = ({
  children,
  variant = 'elevated',
  padding = 'medium',
  element = 'div',
  href,
  onClick,
  hoverable = true,
  className = '',
  style,
}) => {
  const baseClasses = 'apple-card';
  const variantClass = `apple-card-${variant}`;
  const paddingClass = `apple-card-padding-${padding}`;
  const hoverableClass = hoverable ? 'apple-card-hoverable' : '';
  const clickableClass = (href || onClick) ? 'apple-card-clickable' : '';

  const allClasses = [
    baseClasses,
    variantClass,
    paddingClass,
    hoverableClass,
    clickableClass,
    className
  ].filter(Boolean).join(' ');

  const commonProps = {
    className: allClasses,
    style,
    onClick,
  };

  if (element === 'link' && href) {
    return (
      <Link href={href} {...commonProps}>
        {children}
      </Link>
    );
  }

  const Component = element as keyof JSX.IntrinsicElements;

  return (
    <Component {...commonProps}>
      {children}
    </Component>
  );
};

export default AppleCard;