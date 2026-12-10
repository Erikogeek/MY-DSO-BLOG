import React from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Header, { NavItem } from '@site/src/components/header';
import Hero from '@site/src/components/hero';
import MySkills, { SkillItem } from '@site/src/components/my-skills';
import MyProjectHighlights, {
  ProjectItem,
} from '@site/src/components/my-project-highlights';
import Contact, { ContactLink } from '@site/src/components/contact';
import Footer from '@site/src/components/footer';
import styles from './index.module.css';

/**
 * Main landing page assembling all modular portfolio sections.
 * Uses Docusaurus's useBaseUrl hook to ensure assets and internal routes resolve properly on GitHub Pages.
 */
export default function Home(): React.JSX.Element {
  // Navigation bar items linking to page anchors and the Docusaurus blog
  const navItems: NavItem[] = [
    { label: 'About me', href: '#about-me' },
    { label: 'My skills', href: '#my-skills' },
    { label: 'My projects', href: '#my-projects' },
    { label: 'Contact', href: '#contact' },
    { label: 'Blog', href: useBaseUrl('/blog') },
  ];

  // Technical skills displayed in the MySkills grid with hover details
  const skills: SkillItem[] = [
    {
      name: 'HTML',
      iconSrc: useBaseUrl('/img/portfolio/html.svg'),
      usageDetails: [
        'Semantic page structure',
        'Accessible landmarks & forms',
        'SEO-friendly markup',
      ],
    },
    {
      name: 'CSS',
      iconSrc: useBaseUrl('/img/portfolio/css.svg'),
      usageDetails: [
        'Responsive Flexbox & Grid layouts',
        'Scoped CSS Modules',
        'Smooth hover animations',
      ],
    },
    {
      name: 'Static site generator',
      iconSrc: useBaseUrl('/img/portfolio/docusaurus.svg'),
      usageDetails: [
        'Docusaurus portfolio & blog setup',
        'Markdown technical documentation',
        'Custom React components',
      ],
    },
    {
      name: 'Python',
      iconSrc: useBaseUrl('/img/portfolio/python.svg'),
      usageDetails: [
        'Automation & utility scripts',
        'REST API development',
        'Automated testing',
      ],
    },
    {
      name: 'Shell scripting',
      iconSrc: useBaseUrl('/img/portfolio/shell.svg'),
      usageDetails: [
        'Bash automation workflows',
        'Server & environment setup',
        'Log parsing & maintenance',
      ],
    },
    {
      name: 'Yaml',
      iconSrc: useBaseUrl('/img/portfolio/yaml.svg'),
      usageDetails: [
        'GitHub Actions workflow files',
        'Docker Compose configurations',
        'Declarative infrastructure',
      ],
    },
    {
      name: 'Container',
      iconSrc: useBaseUrl('/img/portfolio/docker.svg'),
      usageDetails: [
        'Multi-container Docker setups',
        'Hardened container images',
        'Reproducible local environments',
      ],
    },
    {
      name: 'CI/CD with GitHub Actions',
      iconSrc: useBaseUrl('/img/portfolio/github-actions.svg'),
      usageDetails: [
        'Automated builds and tests',
        'Pre-built actions for common tasks',
        'Push, pull request, or schedule',
        'Automated deployments',
      ],
    },
    {
      name: 'IT Security',
      iconSrc: useBaseUrl('/img/portfolio/security.svg'),
      usageDetails: [
        'OWASP vulnerability analysis',
        'Secret management with env vars',
        'Container & pipeline hardening',
      ],
    },
  ];

  // Featured DevSecOps projects linked to Docusaurus documentation pages and GitHub repositories
  const projects: ProjectItem[] = [
    {
      id: 'baby-tools',
      title: 'Baby Tools',
      imageSrc: useBaseUrl('/img/portfolio/baby-tools.png'),
      tags: [
        { label: 'Python', iconSrc: useBaseUrl('/img/portfolio/python.svg') },
        {
          label: 'Container',
          iconSrc: useBaseUrl('/img/portfolio/docker.svg'),
        },
      ],
      description:
        'Automated utility scripts and containerized tools designed to streamline everyday workflows.',
      docsUrl: useBaseUrl('/docs/baby-tools'),
      githubUrl: 'https://github.com',
    },
    {
      id: 'truck-signs-api',
      title: 'Truck Signs API',
      imageSrc: useBaseUrl('/img/portfolio/truck-signs.png'),
      tags: [
        { label: 'Python', iconSrc: useBaseUrl('/img/portfolio/python.svg') },
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portfolio/security.svg'),
        },
      ],
      description:
        'RESTful API service built with security-first principles, automated testing, and CI/CD pipelines.',
      docsUrl: useBaseUrl('/docs/truck-signs-api'),
      githubUrl: 'https://github.com',
    },
    {
      id: 'juice-shop-meister',
      title: 'Juice Shop Meister',
      imageSrc: useBaseUrl('/img/portfolio/juice-shop.png'),
      tags: [
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portfolio/security.svg'),
        },
        {
          label: 'Shell scripting',
          iconSrc: useBaseUrl('/img/portfolio/shell.svg'),
        },
      ],
      description:
        'Security analysis and automated vulnerability remediation exercises based on OWASP Juice Shop.',
      docsUrl: useBaseUrl('/docs/juice-shop-meister'),
      githubUrl: 'https://github.com',
    },
    {
      id: 'minecraft',
      title: 'Project Minecraft',
      imageSrc: useBaseUrl('/img/portfolio/minecraft.png'),
      tags: [
        { label: 'Yaml', iconSrc: useBaseUrl('/img/portfolio/yaml.svg') },
        {
          label: 'Shell scripting',
          iconSrc: useBaseUrl('/img/portfolio/shell.svg'),
        },
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portfolio/security.svg'),
        },
        {
          label: 'Container',
          iconSrc: useBaseUrl('/img/portfolio/docker.svg'),
        },
      ],
      description:
        'Containerized Minecraft server infrastructure automated via YAML configurations and shell scripts with hardened security defaults.',
      docsUrl: useBaseUrl('/docs/minecraft'),
      githubUrl: 'https://github.com',
    },
    {
      id: 'wordpress-hosten',
      title: 'WordPress hosten',
      imageSrc: useBaseUrl('/img/portfolio/wordpress.png'),
      tags: [
        {
          label: 'Container',
          iconSrc: useBaseUrl('/img/portfolio/docker.svg'),
        },
        { label: 'Yaml', iconSrc: useBaseUrl('/img/portfolio/yaml.svg') },
      ],
      description:
        'Production-ready multi-container WordPress deployment using Docker Compose and automated backups.',
      docsUrl: useBaseUrl('/docs/wordpress-hosten'),
      githubUrl: 'https://github.com',
    },
  ];

  // External contact methods
  const contactLinks: ContactLink[] = [
    {
      label: 'zfouedjio@yahoo.de',
      href: 'mailto:zfouedjio@yahoo.de',
      iconSrc: useBaseUrl('/img/portfolio/mail.svg'),
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Erikogeek',
      iconSrc: useBaseUrl('/img/portfolio/github.svg'),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/eric-fouedjio-00131821b/',
      iconSrc: useBaseUrl('/img/portfolio/linkedin.svg'),
    },
    {
      label: 'Xing',
      href: 'https://www.xing.com/profile/Eric_Fouedjio/web_profiles?nwt_nav=profile_icon',
      iconSrc: useBaseUrl('/img/portfolio/xing.svg'),
    },
  ];

  return (
    <div className={styles.pageWrapper}>
      <Header navItems={navItems} />
      <main>
        <Hero
          greeting="Hey there. 👋 I am"
          name="Eric Fouedjio"
          role="DevSecOps Engineer"
          description="Passionate about building secure, automated cloud infrastructure and CI/CD pipelines. Always eager to learn new DevSecOps practices and improve software reliability."
          ctaLabel="Contact me"
          ctaHref="#contact"
          profileImageSrc={useBaseUrl('/img/portfolio/profile.png')}
          profileImageAlt="Portrait photo of Eric Fouedjio"
        />
        <MySkills title="My skills" skills={skills} />
        <MyProjectHighlights
          title="My project highlights"
          projects={projects}
          moreProjectsUrl={useBaseUrl('/docs/intro')}
        />
        <Contact
          title="Contact me"
          introText="Feel free to reach out with job offers or opportunities like:"
          bulletPoints={[
            'DevSecOps or Cloud Engineering roles',
            'Automating CI/CD pipelines and container security',
            'Open to remote work and relocation',
          ]}
          closingHeadline="Looking forward to hearing from you!"
          links={contactLinks}
        />
      </main>
      <Footer
        copyrightText="© Eric Fouedjio 2025"
        legalNoticeLabel="Legal notice"
        legalNoticeHref={useBaseUrl('/legal-notice')}
      />
    </div>
  );
}
