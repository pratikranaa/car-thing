'use client';

import React, { useEffect, useRef, useState } from 'react';

interface FlowingTextProps {
  text: string;
  gradientColors?: string[];
  animationDuration?: number;
  triggerOnHover?: boolean;
  triggerOnScroll?: boolean;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
}

const FlowingText: React.FC<FlowingTextProps> = ({
  text,
  gradientColors = ['#007AFF', '#5856D6', '#AF52DE', '#FF2D92'],
  animationDuration = 3000,
  triggerOnHover = false,
  triggerOnScroll = true,
  className = '',
  as: Component = 'span'
}) => {
  const textRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(!triggerOnScroll);
  const [isHovered, setIsHovered] = useState(false);

  // Create gradient string from colors
  const gradientString = `linear-gradient(90deg, ${gradientColors.join(', ')}, ${gradientColors[0]})`;

  useEffect(() => {
    if (!triggerOnScroll) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (textRef.current) {
      observer.observe(textRef.current);
    }

    return () => observer.disconnect();
  }, [triggerOnScroll]);

  const shouldAnimate = triggerOnHover ? isHovered : isVisible;

  const textStyle: React.CSSProperties = {
    background: gradientString,
    backgroundSize: '400% 100%',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundPosition: '0% 50%',
    animation: shouldAnimate ? `apple-text-gradient-flow ${animationDuration}ms ease-in-out infinite` : 'none',
    position: 'relative',
    display: 'inline-block',
  };

  const underlineStyle: React.CSSProperties = {
    content: '""',
    position: 'absolute',
    bottom: '-4px',
    left: '0',
    right: '0',
    height: '3px',
    background: gradientString,
    backgroundSize: '200% 100%',
    borderRadius: '2px',
    opacity: shouldAnimate ? 1 : 0,
    animation: shouldAnimate ? `apple-underline-flow ${animationDuration * 0.8}ms ease-in-out infinite` : 'none',
    transform: shouldAnimate ? 'translateX(0)' : 'translateX(-100%)',
    transition: 'opacity 0.3s ease, transform 0.3s ease',
  };

  return (
    <Component
      ref={textRef}
      className={`apple-flowing-text ${className}`}
      style={textStyle}
      onMouseEnter={() => triggerOnHover && setIsHovered(true)}
      onMouseLeave={() => triggerOnHover && setIsHovered(false)}
    >
      {text}
      <span
        style={underlineStyle}
        className="apple-flowing-underline"
      />
    </Component>
  );
};

export default FlowingText;