import React from 'react';
import './NeoButton.scss';

export interface NeoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
}

export const NeoButton: React.FC<NeoButtonProps> = ({
  children,
  className = '',
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  as = 'button',
  href,
  target,
  rel,
  ...restProps
}) => {
  const classes = [
    'neo-button',
    `neo-button--${variant}`,
    `neo-button--${size}`,
    fullWidth ? 'neo-button--full-width' : '',
    className,
  ].filter(Boolean).join(' ');

  if (as === 'a' && href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel || (target === '_blank' ? 'noopener noreferrer' : undefined)}
        className={classes}
      >
        {children}
      </a>
    );
  }

  const { type: providedType, ...buttonProps } = restProps;
  const buttonType = providedType ?? 'button';

  return (
    <button type={buttonType} className={classes} {...buttonProps}>
      {children}
    </button>
  );
};
