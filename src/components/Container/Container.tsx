import React from 'react';
import './Container.scss';

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  as?: keyof JSX.IntrinsicElements;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  maxWidth = 'lg',
  as: Component = 'div',
}) => {
  return (
    <Component className={`container container--${maxWidth} ${className}`}>
      {children}
    </Component>
  );
};
