import React from 'react';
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
 * Sticky top navigation bar displaying anchor links to portfolio sections and the Docusaurus blog.
 */
export default function Header({ navItems }: HeaderProps): React.JSX.Element {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main Navigation">
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className={styles.navLink}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
