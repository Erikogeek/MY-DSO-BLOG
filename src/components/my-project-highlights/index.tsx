import React, { useState } from 'react';
import styles from './my-project-highlights.module.css';

/**
 * Interface representing a technology tag badge inside a project card.
 */
export interface ProjectTag {
  label: string;
  iconSrc: string;
}

/**
 * Interface representing a single highlighted project entry.
 */
export interface ProjectItem {
  id: string;
  title: string;
  imageSrc: string;
  tags: ProjectTag[];
  description: string;
  docsUrl: string;
  githubUrl: string;
}

/**
 * Props for the MyProjectHighlights component.
 */
export interface MyProjectHighlightsProps {
  title: string;
  projects: ProjectItem[];
  moreProjectsUrl: string;
}

/**
 * Interactive project showcase allowing users to switch between featured projects on desktop,
 * and displaying numbered project cards vertically on mobile.
 */
export default function MyProjectHighlights({
  title,
  projects,
  moreProjectsUrl,
}: MyProjectHighlightsProps): React.JSX.Element {
  // Tracks the index of the currently selected project in the desktop sidebar list
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const activeProject = projects[selectedIndex];

  return (
    <section id="my-projects" className={styles.projectsSection}>
      <div className={styles.container}>
        <h2 className={styles.title}>{title}</h2>

        {/* Desktop Interactive Project Switcher */}
        <div className={styles.desktopContentWrapper}>
          {/* Left sidebar: Numbered project selector list */}
          <div className={styles.sidebar}>
            <ol className={styles.projectList}>
              {projects.map((project, index) => (
                <li key={project.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    className={`${styles.projectTab} ${
                      index === selectedIndex ? styles.activeTab : ''
                    }`}
                  >
                    {index + 1}. {project.title}
                  </button>
                </li>
              ))}
            </ol>
            <a href={moreProjectsUrl} className={styles.moreLink}>
              ↳ see more projects
            </a>
          </div>

          {/* Right detail card: Displays details for the active project */}
          {activeProject && (
            <div className={styles.detailCard}>
              <div className={styles.cardHeader}>
                <h3 className={styles.projectTitle}>{activeProject.title}</h3>
                <div className={styles.tagList}>
                  {activeProject.tags.map((tag) => (
                    <span key={tag.label} className={styles.tagBadge}>
                      <img
                        src={tag.iconSrc}
                        alt={tag.label}
                        className={styles.tagIcon}
                      />
                      {tag.label}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.cardBody}>
                <img
                  src={activeProject.imageSrc}
                  alt={activeProject.title}
                  className={styles.projectImage}
                />
                <div className={styles.projectInfo}>
                  <p className={styles.projectDescription}>
                    {activeProject.description}
                  </p>
                  <div className={styles.buttonGroup}>
                    <a
                      href={activeProject.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.primaryBtn}
                    >
                      Documentation
                    </a>
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.secondaryBtn}
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Stacked Numbered Cards (matching mobile design) */}
        <div className={styles.mobileCardsList}>
          {projects.map((project, index) => (
            <article key={project.id} className={styles.mobileCard}>
              <h3 className={styles.mobileProjectTitle}>
                {index + 1}. {project.title}
              </h3>

              <div className={styles.mobileTagList}>
                {project.tags.map((tag) => (
                  <span key={tag.label} className={styles.tagBadge}>
                    <img
                      src={tag.iconSrc}
                      alt=""
                      aria-hidden="true"
                      className={styles.tagIcon}
                    />
                    {tag.label}
                  </span>
                ))}
              </div>

              <img
                src={project.imageSrc}
                alt=""
                aria-hidden="true"
                className={styles.mobileProjectImage}
              />

              <p className={styles.mobileProjectDescription}>
                {project.description}
              </p>

              <div className={styles.mobileButtonGroup}>
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.primaryBtn}
                >
                  Documentation
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.secondaryBtn}
                >
                  GitHub
                </a>
              </div>
            </article>
          ))}

          <a href={moreProjectsUrl} className={styles.mobileMoreLink}>
            ↳ see more projects
          </a>
        </div>
      </div>
    </section>
  );
}
