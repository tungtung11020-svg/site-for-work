import React, { useState } from 'react';
import { Container } from '../Container';
import { NeoButton } from '../NeoButton';
import './StickyHeader.scss';

export interface NavLink {
  label: string;
  href: string;
}

export interface StickyHeaderProps {
  logo?: React.ReactNode;
  navLinks?: NavLink[];
  activeLink?: string;
  className?: string;
  showTelegramCTA?: boolean;
}

export const StickyHeader: React.FC<StickyHeaderProps> = ({
  logo,
  navLinks = [],
  activeLink = '',
  className = '',
  showTelegramCTA = true,
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleNavLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`sticky-header ${className}`}>
      <Container className="sticky-header__container" maxWidth="xl">
        <div className="sticky-header__logo">
          {logo}
        </div>

        <button
          className="sticky-header__mobile-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          onClick={toggleMobileMenu}
          type="button"
        >
          <span className="sticky-header__mobile-toggle-icon" />
        </button>

        <nav
          className={`sticky-header__nav ${isMobileMenuOpen ? 'sticky-header__nav--open' : ''}`}
          aria-label="Main navigation"
        >
          <ul className="sticky-header__nav-list">
            {navLinks.map((link) => (
              <li key={link.href} className="sticky-header__nav-item">
                <a
                  href={link.href}
                  className={`sticky-header__nav-link ${
                    activeLink === link.href ? 'sticky-header__nav-link--active' : ''
                  }`}
                  onClick={handleNavLinkClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {showTelegramCTA && (
          <div className="sticky-header__cta">
            <NeoButton
              as="a"
              href="https://t.me/sleepswaag"
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
              size="sm"
            >
              <span className="sticky-header__cta-icon">📱</span>
              Telegram
            </NeoButton>
          </div>
        )}
      </Container>
    </header>
  );
};
