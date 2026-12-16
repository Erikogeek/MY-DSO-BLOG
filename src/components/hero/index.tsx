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
        {/* Header group: Greeting, Name, Role */}
        <div className={styles.headerGroup}>
          <p className={styles.greeting}>{greeting}</p>
          <h1 className={styles.name}>{name}</h1>
          <h2 className={styles.role}>{role}</h2>
        </div>

        {/* Profile image: Appears on the right on desktop, between title and description on mobile */}
        <div className={styles.imageWrapper}>
          <img
            src={profileImageSrc}
            alt={profileImageAlt}
            className={styles.profileImage}
          />
        </div>

        {/* Body group: Description and CTA button */}
        <div className={styles.bodyGroup}>
          <p className={styles.description}>{description}</p>
          <div className={styles.ctaWrapper}>
            <a href={ctaHref} className={styles.ctaButton}>
              {ctaLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
