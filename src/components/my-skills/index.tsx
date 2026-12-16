import React, { useState, useRef } from 'react';
import styles from './my-skills.module.css';

/**
 * Interface representing a single technical skill with an SVG icon and usage details.
 */
export interface SkillItem {
  name: string;
  iconSrc: string;
  usageDetails: string[];
}

/**
 * Props for the MySkills section component.
 */
export interface MySkillsProps {
  title: string;
  skills: SkillItem[];
}

/**
 * Responsive grid displaying technical skills on desktop,
 * and a 3-item swipeable carousel with pagination dots on mobile.
 */
export default function MySkills({ title, skills }: MySkillsProps): React.JSX.Element {
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Split skills into chunks of 3 for mobile slides
  const slides: SkillItem[][] = [];
  for (let i = 0; i < skills.length; i += 3) {
    slides.push(skills.slice(i, i + 3));
  }

  const handleScroll = () => {
    if (!carouselRef.current) return;
    const { scrollLeft, clientWidth } = carouselRef.current;
    if (clientWidth > 0) {
      const index = Math.round(scrollLeft / clientWidth);
      setActiveSlide(index);
    }
  };

  const scrollToSlide = (index: number) => {
    if (!carouselRef.current) return;
    const clientWidth = carouselRef.current.clientWidth;
    carouselRef.current.scrollTo({
      left: index * clientWidth,
      behavior: 'smooth',
    });
    setActiveSlide(index);
  };

  return (
    <section id="my-skills" className={styles.skillsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>{title}</h2>

        {/* Desktop Grid */}
        <div className={styles.desktopGrid}>
          {skills.map((skill) => (
            <div key={skill.name} className={styles.card} tabIndex={0}>
              {/* Default front view: Icon and skill title */}
              <div className={styles.cardDefault}>
                <img
                  src={skill.iconSrc}
                  alt={`${skill.name} icon`}
                  className={styles.icon}
                />
                <span className={styles.skillName}>{skill.name}</span>
              </div>

              {/* Hover/Focus detail view: "How I used this skill" */}
              <div className={styles.cardDetails}>
                <h3 className={styles.detailsTitle}>How I used this skill</h3>
                <ul className={styles.detailsList}>
                  {skill.usageDetails.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile Swipe Carousel (max 3 skills per slide) */}
        <div className={styles.mobileCarouselWrapper}>
          <div
            ref={carouselRef}
            className={styles.mobileCarousel}
            onScroll={handleScroll}
          >
            {slides.map((group, slideIndex) => (
              <div key={slideIndex} className={styles.mobileSlide}>
                {group.map((skill) => (
                  <div key={skill.name} className={styles.mobileCard}>
                    <div className={styles.mobileCardLeft}>
                      <img
                        src={skill.iconSrc}
                        alt=""
                        aria-hidden="true"
                        className={styles.mobileIcon}
                      />
                      <span className={styles.mobileSkillName}>{skill.name}</span>
                    </div>
                    <ul className={styles.mobileDetailsList}>
                      {skill.usageDetails.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ))}
          </div>

          {/* Pagination Dots */}
          {slides.length > 1 && (
            <div className={styles.paginationDots} role="tablist" aria-label="Skill slides">
              {slides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  aria-label={`Show skill group ${index + 1}`}
                  aria-selected={activeSlide === index}
                  className={`${styles.dot} ${
                    activeSlide === index ? styles.dotActive : ''
                  }`}
                  onClick={() => scrollToSlide(index)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
