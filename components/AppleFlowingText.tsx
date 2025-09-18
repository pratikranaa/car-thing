'use client';

import React, { useEffect, useRef, useState } from 'react';

type FlowDirection = 'left-to-right' | 'right-to-left' | 'center-out';
type TriggerType = 'load' | 'hover' | 'scroll';
type GradientPreset = 'blue-purple' | 'purple-pink' | 'pink-orange' | 'blue-cyan' | 'rainbow' | 'custom';

interface AppleFlowingTextProps {
  children: React.ReactNode;
  gradientPreset?: GradientPreset;
  customColors?: string[];
  animationDuration?: number;
  direction?: FlowDirection;
  trigger?: TriggerType;
  loop?: boolean;
  showUnderline?: boolean;
  underlineHeight?: number;
  className?: string;
  textClassName?: string;
}

const gradientPresets = {
  'blue-purple': ['#007AFF', '#5856D6'],
  'purple-pink': ['#AF52DE', '#FF2D92'],
  'pink-orange': ['#FF2D92', '#FF9500'],
  'blue-cyan': ['#007AFF', '#64D2FF'],
  'rainbow': ['#FF3B30', '#FF9500', '#FFCC02', '#30D158', '#007AFF', '#5856D6', '#AF52DE'],
};

const AppleFlowingText: React.FC<AppleFlowingTextProps> = ({
  children,
  gradientPreset = 'blue-purple',
  customColors,
  animationDuration = 3000,
  direction = 'left-to-right',
  trigger = 'scroll',
  loop = true,
  showUnderline = true,
  underlineHeight = 3,
  className = '',
  textClassName = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isActive, setIsActive] = useState(trigger === 'load');

  // Get gradient colors
  const colors = customColors || 
    (gradientPreset && gradientPreset !== 'custom' ? gradientPresets[gradientPreset as keyof typeof gradientPresets] : null) || 
    gradientPresets['blue-purple'];
  
  // Create seamless gradient for animation
  const seamlessColors = [...colors, colors[0]];
  const gradientString = `linear-gradient(90deg, ${seamlessColors.join(', ')})`;

  useEffect(() => {
    if (trigger === 'load') {
      setIsActive(true);
      return;
    }

    if (trigger === 'scroll') {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsActive(entry.isIntersecting);
        },
        { threshold: 0.3 }
      );

      if (containerRef.current) {
        observer.observe(containerRef.current);
      }

      return () => observer.disconnect();
    }
  }, [trigger]);

  const handleMouseEnter = () => {
    if (trigger === 'hover') {
      setIsActive(true);
    }
  };

  const handleMouseLeave = () => {
    if (trigger === 'hover') {
      setIsActive(false);
    }
  };

  // Animation styles
  const getAnimationDirection = () => {
    switch (direction) {
      case 'right-to-left':
        return 'reverse';
      case 'center-out':
        return 'alternate';
      default:
        return 'normal';
    }
  };

  const textStyle: React.CSSProperties = {
    background: gradientString,
    backgroundSize: '400% 100%',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundPosition: '0% 50%',
    animation: isActive 
      ? `apple-text-gradient-flow ${animationDuration}ms ease-in-out ${loop ? 'infinite' : '1'}`
      : 'none',
    animationDirection: getAnimationDirection(),
    display: 'inline-block',
    position: 'relative',
    // Fallback color for browsers that don't support gradient text
    color: 'var(--apple-blue)',
  };

  const underlineStyle: React.CSSProperties = {
    position: 'absolute',
    bottom: `-${underlineHeight + 2}px`,
    left: '0',
    right: '0',
    height: `${underlineHeight}px`,
    background: gradientString,
    backgroundSize: '200% 100%',
    borderRadius: `${underlineHeight / 2}px`,
    opacity: isActive && showUnderline ? 1 : 0,
    animation: isActive && showUnderline
      ? `apple-underline-flow ${animationDuration * 0.8}ms ease-in-out ${loop ? 'infinite' : '1'}`
      : 'none',
    animationDirection: getAnimationDirection(),
    transition: 'opacity 0.3s ease',
  };

  return (
    <div
      ref={containerRef}
      className={`apple-flowing-text-container ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ position: 'relative', display: 'inline-block' }}
    >
      <span
        className={`apple-flowing-text ${textClassName}`}
        style={textStyle}
      >
        {children}
      </span>
      {showUnderline && (
        <div
          className="apple-flowing-underline"
          style={underlineStyle}
        />
      )}
    </div>
  );
};

export default AppleFlowingText;