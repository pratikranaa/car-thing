'use client';

import React from 'react';
import AppleCard from './AppleCard';

interface AppleBlogCardProps {
  title: string;
  description: string;
  image?: string;
  date?: string;
  author?: string;
  readTime?: string;
  href: string;
  className?: string;
}

const AppleBlogCard: React.FC<AppleBlogCardProps> = ({
  title,
  description,
  image,
  date,
  author,
  readTime,
  href,
  className = '',
}) => {
  return (
    <AppleCard
      variant="elevated"
      padding="large"
      element="link"
      href={href}
      className={`apple-blog-card ${className}`}
    >
      {image && (
        <img 
          src={image} 
          alt={title}
          className="apple-card-image"
        />
      )}
      <h3 className="apple-card-title">
        {title}
      </h3>
      <p className="apple-card-description">
        {description}
      </p>
      {(date || author || readTime) && (
        <div className="apple-card-meta">
          {date && <span>{date}</span>}
          {author && <span> • {author}</span>}
          {readTime && <span> • {readTime}</span>}
        </div>
      )}
    </AppleCard>
  );
};

export default AppleBlogCard;