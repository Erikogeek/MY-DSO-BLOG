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
  ];

  // Technical skills displayed in the MySkills grid with hover details
  const skills: SkillItem[] = [
    {
      name: 'HTML',
      iconSrc: useBaseUrl('/img/portofolio/Skil card HTML.svg'),
      usageDetails: [
        'Semantic page structure',
        'Accessible landmarks & forms',
        'SEO-friendly markup',
      ],
    },
    {
      name: 'CSS',
      iconSrc: useBaseUrl('/img/portofolio/Skil card  CSS.svg'),
      usageDetails: [
        'Responsive Flexbox & Grid layouts',
        'Scoped CSS Modules',
        'Smooth hover animations',
      ],
    },
    {
      name: 'Static site generator',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Docusauros.svg'),
      usageDetails: [
        'Docusaurus portfolio & blog setup',
        'Markdown technical documentation',
        'Custom React components',
      ],
    },
    {
      name: 'Python',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Python.svg'),
      usageDetails: [
        'Automation & utility scripts',
        'REST API development',
        'Automated testing',
      ],
    },
    {
      name: 'Shell scripting',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
      usageDetails: [
        'Bash automation workflows',
        'Server & environment setup',
        'Log parsing & maintenance',
      ],
    },
    {
      name: 'Yaml',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Yaml.svg'),
      usageDetails: [
        'GitHub Actions workflow files',
        'Docker Compose configurations',
        'Declarative infrastructure',
      ],
    },
    {
      name: 'Container',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Container.svg'),
      usageDetails: [
        'Multi-container Docker setups',
        'Hardened container images',
        'Reproducible local environments',
      ],
    },
    {
      name: 'CI/CD with GitHub Actions',
      iconSrc: useBaseUrl('/img/portofolio/CD.svg'),
      usageDetails: [
        'Automated builds and tests',
        'Pre-built actions for common tasks',
        'Push, pull request, or schedule',
        'Automated deployments',
      ],
    },
    {
      name: 'IT Security',
      iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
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
      id: 'v-server-setup',
      title: 'V-Server-Setup',
      imageSrc: useBaseUrl('/img/portofolio/V-Server-Setup.png'), // Prüfe exakt, ob die Datei .png oder .PNG heißt!
      tags: [
        {
          label: 'Linux and SSH',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
        {
          label: 'Nginx as web server',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
      ],
      description:
        'Configure SSH key based access and disable password authentication. Install and configure a web server (NGINX). Install and configure git.',
      docsUrl: useBaseUrl('https://github.com/Erikogeek/MinecraftServer/blob/main/README.md'),
      githubUrl: 'https://github.com/Erikogeek/MinecraftServer',
    },
    {
      id: 'baby-tools',
      title: 'Baby Tools',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt5.png'),
      tags: [
        { label: 'Python', iconSrc: useBaseUrl('/img/portofolio/Skil card Python.svg') },
        {
          label: 'Container',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Container.svg'),
        },
      ],
      description:
        'Automated utility scripts and containerized tools designed to streamline everyday workflows.',
      docsUrl: useBaseUrl('https://github.com/Erikogeek/baby-tools-world/blob/main/README.md'),
      githubUrl: 'https://github.com/Erikogeek/baby-tools-world',
    },
    {
      id: 'Conduit Deployment',
      title: 'Conduit Deployment',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt4.png'), // Prüfe exakt, ob die Datei .png oder .PNG heißt!
      tags: [
        {
          label: 'CI/CD with Github Actions',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
        {
          label: 'Docker compose',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
      ],
      description:
        'Containerization a full-stack web application consisting of Django backend,Angular frontend client and PostgreSQL database.Automated delivery process.',
      docsUrl: useBaseUrl('https://github.com/Erikogeek/Conduit-Deployment/blob/main/README.md'),
      githubUrl: 'https://github.com/Erikogeek/Conduit-Deployment',
    },

    {
      id: 'truck-signs-api',
      title: 'Truck Signs API',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt2.png'),
      tags: [
        { label: 'Python', iconSrc: useBaseUrl('/img/portofolio/Skil card Python.svg') },
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
      ],
      description:
        'RESTful API service built with security-first principles, automated testing, and CI/CD pipelines.',
      docsUrl: useBaseUrl('https://github.com/Erikogeek/truck-signs-api/blob/main/README.md'),
      githubUrl: 'https://github.com/Erikogeek/truck-signs-api/',
    },
    {
      id: 'juice-shop-meister',
      title: 'Juice Shop Meister',
      imageSrc: useBaseUrl('/img/portofolio/Owasp juice Shop.png'),
      tags: [
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
        {
          label: 'Shell scripting',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
      ],
      description:
        'Security analysis and automated vulnerability remediation exercises based on OWASP Juice Shop.',
      docsUrl: useBaseUrl('https://github.com/Erikogeek/MY-DSO-BLOG/blob/main/Juice%20Shop%20Master/README.md'),
      githubUrl: 'https://github.com/Erikogeek/MY-DSO-BLOG/tree/main/Juice%20Shop%20Master',
    },
    {
      id: 'minecraft',
      title: 'Project Minecraft',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt6.png'),
      tags: [
        { label: 'Yaml', iconSrc: useBaseUrl('/img/portofolio/Skil card Yaml.svg') },
        {
          label: 'Shell scripting',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
        {
          label: 'Container',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Container.svg'),
        },
      ],
      description:
        'Containerized Minecraft server infrastructure automated via YAML configurations and shell scripts with hardened security defaults.',
      docsUrl: useBaseUrl('https://github.com/Erikogeek/MinecraftServer/blob/main/README.md'),
      githubUrl: 'https://github.com/Erikogeek/MinecraftServer',
    },
    {
      id: 'wordpress-hosten',
      title: 'WordPress hosten',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt2.png'),
      tags: [
        {
          label: 'Container',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Container.svg'),
        },
        { label: 'Yaml', iconSrc: useBaseUrl('/img/portofolio/Skil card Yaml.svg') },
      ],
      description:
        'Production-ready multi-container WordPress deployment using Docker Compose and automated backups.',
      docsUrl: useBaseUrl('https://github.com/Erikogeek/Wordpress'),
      githubUrl: 'https://github.com/Erikogeek/Wordpress',
    },
  ];

  // External contact methods
  const contactLinks: ContactLink[] = [
    {
      label: 'zfouedjio@yahoo.de',
      href: 'mailto:zfouedjio@yahoo.de',
      iconSrc: useBaseUrl('/img/portofolio/mail.png'),
    },
    {
      label: 'GitHub',
      href: 'https://github.com/Erikogeek?tab=repositories',
      iconSrc: useBaseUrl('/img/github.svg'),
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/eric-fouedjio-00131821b/',
      iconSrc: useBaseUrl('/img/portofolio/linkedin.png'),
    },
    {
      label: 'Xing',
      href: 'https://www.xing.com/profile/Eric_Fouedjio/web_profiles?nwt_nav=profile_icon',
      iconSrc: useBaseUrl('/img/portofolio/xing.png'),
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
          profileImageSrc={useBaseUrl('/img/portofolio/profile..jpg')}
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
