import React from 'react';
import './Badge.scss';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger';
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  className = '',
  as: Component = 'span',
}) => {
  return (
    <Component className={`badge badge--${variant} ${className}`}>
      {children}
    </Component>
  );
};
