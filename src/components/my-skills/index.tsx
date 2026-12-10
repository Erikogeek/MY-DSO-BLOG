import React from 'react';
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
 * Responsive grid displaying technical skills.
 * Hovering or focusing a card reveals a "How I used this skill" overlay with bullet points.
 */
export default function MySkills({ title, skills }: MySkillsProps): React.JSX.Element {
  return (
    <section id="my-skills" className={styles.skillsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>{title}</h2>
        <div className={styles.grid}>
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
      </div>
    </section>
  );
}
