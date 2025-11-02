import React from 'react';
import './GlassCard.scss';

export interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  as?: keyof JSX.IntrinsicElements;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  padding = 'md',
  as: Component = 'div',
}) => {
  return (
    <Component className={`glass-card glass-card--padding-${padding} ${className}`}>
      {children}
    </Component>
  );
};
