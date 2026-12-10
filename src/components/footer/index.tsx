import React from 'react';
import styles from './footer.module.css';

/**
 * Props for the Footer component.
 */
export interface FooterProps {
  copyrightText: string;
  legalNoticeLabel: string;
  legalNoticeHref: string;
}

/**
 * Page footer containing a smooth scroll-to-top button, copyright notice, and legal link.
 */
export default function Footer({
  copyrightText,
  legalNoticeLabel,
  legalNoticeHref,
}: FooterProps): React.JSX.Element {
  // Smoothly scrolls the viewport back to the top of the page
  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={styles.scrollTopBtn}
      >
        ↑
      </button>
      <p className={styles.copyright}>{copyrightText}</p>
      <a href={legalNoticeHref} className={styles.legalLink}>
        {legalNoticeLabel}
      </a>
    </footer>
  );
}
