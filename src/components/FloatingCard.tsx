import React from 'react';

interface FloatingCardProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  delayIndex?: number;
  drift?: boolean;
  amberGlow?: boolean;
  tiltStrength?: number;
  as?: 'div' | 'article' | 'figure';
}

export const FloatingCard: React.FC<FloatingCardProps> = ({
  children,
  className = '',
  innerClassName = '',
  as = 'div',
}) => {
  const InnerTag = as;

  return (
    <InnerTag className={`group relative h-full float-card ${className} ${innerClassName}`}>
      {children}
    </InnerTag>
  );
};
