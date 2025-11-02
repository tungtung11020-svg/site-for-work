import React from 'react';
import './Section.scss';

export interface SectionProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  background?: 'default' | 'surface' | 'transparent';
  as?: keyof JSX.IntrinsicElements;
}

export const Section: React.FC<SectionProps> = ({
  children,
  className = '',
  padding = 'md',
  background = 'default',
  as: Component = 'section',
}) => {
  return (
    <Component
      className={`section section--padding-${padding} section--bg-${background} ${className}`}
    >
      {children}
    </Component>
  );
};
