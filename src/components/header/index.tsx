import React, { useState, useEffect, useRef } from 'react';
import styles from './header.module.css';

/**
 * Interface representing a single navigation link item.
 */
export interface NavItem {
  label: string;
  href: string;
}

/**
 * Props for the Header component.
 */
export interface HeaderProps {
  navItems: NavItem[];
}

/**
 * Sticky top navigation bar with hide-on-scroll behavior and mobile burger menu.
 */
export default function Header({ navItems }: HeaderProps): React.JSX.Element {
  const [isVisible, setIsVisible] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show header near the very top or when mobile menu is open
      if (currentScrollY <= 50 || isMenuOpen) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        // Scrolling down -> hide header
        setIsVisible(false);
      } else {
        // Scrolling up -> show header
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header
      className={`${styles.header} ${!isVisible ? styles.headerHidden : ''}`}
    >
      <nav className={styles.nav} aria-label="Main Navigation">
        {/* Mobile Burger Button */}
        <button
          type="button"
          className={styles.burgerButton}
          onClick={toggleMenu}
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
          <span className={styles.burgerLine} />
        </button>

        {/* Navigation Links */}
        <ul
          className={`${styles.navList} ${
            isMenuOpen ? styles.navListOpen : ''
          }`}
        >
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={styles.navLink}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
