import React from 'react';
import styles from './hero.module.css';

/**
 * Props for the Hero section component.
 */
export interface HeroProps {
  greeting: string;
  name: string;
  role: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  profileImageSrc: string;
  profileImageAlt: string;
}

/**
 * Hero section introducing the portfolio owner with a call-to-action button and profile portrait.
 */
export default function Hero({
  greeting,
  name,
  role,
  description,
  ctaLabel,
  ctaHref,
  profileImageSrc,
  profileImageAlt,
}: HeroProps): React.JSX.Element {
  return (
    <section id="about-me" className={styles.hero}>
      <div className={styles.container}>
        {/* Left column: Introduction text and CTA button */}
        <div className={styles.textContent}>
          <p className={styles.greeting}>{greeting}</p>
          <h1 className={styles.name}>{name}</h1>
          <h2 className={styles.role}>{role}</h2>
          <p className={styles.description}>{description}</p>
          <a href={ctaHref} className={styles.ctaButton}>
            {ctaLabel}
          </a>
        </div>

        {/* Right column: Profile image */}
        <div className={styles.imageWrapper}>
          <img
            src={profileImageSrc}
            alt={profileImageAlt}
            className={styles.profileImage}
          />
        </div>
      </div>
    </section>
  );
}
