import React from 'react';
import styles from './contact.module.css';

/**
 * Interface representing a contact channel link (e.g., Email, LinkedIn).
 */
export interface ContactLink {
  label: string;
  href: string;
  iconSrc: string;
}

/**
 * Props for the Contact section component.
 */
export interface ContactProps {
  title: string;
  introText: string;
  bulletPoints: string[];
  closingHeadline: string;
  links: ContactLink[];
}

/**
 * Contact section presenting availability details and external contact links.
 */
export default function Contact({
  title,
  introText,
  bulletPoints,
  closingHeadline,
  links,
}: ContactProps): React.JSX.Element {
  return (
    <section id="contact" className={styles.contactSection}>
      <div className={styles.container}>
        {/* Left column: Contact invitation and opportunities list */}
        <div className={styles.leftColumn}>
          <h2 className={styles.title}>{title}</h2>
          <p className={styles.intro}>{introText}</p>
          <ul className={styles.bulletList}>
            {bulletPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </div>

        {/* Right column: Direct contact links with icons */}
        <div className={styles.rightColumn}>
          <h3 className={styles.closingHeadline}>{closingHeadline}</h3>
          <ul className={styles.linkList}>
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    link.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  className={styles.contactLink}
                >
                  <img
                    src={link.iconSrc}
                    alt=""
                    className={styles.contactIcon}
                  />
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
