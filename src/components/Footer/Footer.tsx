import React from 'react';
import { Container } from '../Container';
import './Footer.scss';

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterProps {
  text?: string;
  links?: FooterLink[];
  className?: string;
}

export const Footer: React.FC<FooterProps> = ({
  text = '© ' + new Date().getFullYear() + ' Sleepswaag. All rights reserved.',
  links = [],
  className = '',
}) => {
  return (
    <footer className={`footer ${className}`}>
      <Container className="footer__content" maxWidth="xl">
        <span className="footer__text">{text}</span>
        {links.length > 0 && (
          <nav className="footer__nav" aria-label="Footer">
            <ul className="footer__nav-list">
              {links.map((link) => (
                <li key={link.href} className="footer__nav-item">
                  <a href={link.href} className="footer__nav-link">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </Container>
    </footer>
  );
};
