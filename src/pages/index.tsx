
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
 * Uses Docusaurus useBaseUrl to resolve assets and internal links correctly on GitHub Pages.
 */
export default function Home(): React.JSX.Element {
  // Navigation items linking to page sections and the Docusaurus blog.
  const navItems: NavItem[] = [
    { label: 'About me', href: '#about-me' },
    { label: 'My skills', href: '#my-skills' },
    { label: 'My projects', href: '#my-projects' },
    { label: 'Contact', href: '#contact' },
  ];

  // Technical skills displayed in the MySkills grid with hover details.
  const skills: SkillItem[] = [
    {
      name: 'HTML',
      iconSrc: useBaseUrl('/img/portofolio/Skil card HTML.svg'),
      usageDetails: [
        'Semantic page structure',
        'Accessible landmarks and forms',
        'SEO-friendly markup',
      ],
    },
    {
      name: 'CSS',
      iconSrc: useBaseUrl('/img/portofolio/Skil card CSS.svg'),
      usageDetails: [
        'Responsive Flexbox and Grid layouts',
        'Scoped CSS Modules',
        'Smooth hover animations',
      ],
    },
    {
      name: 'Static Site Generator',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Docusauros.svg'),
      usageDetails: [
        'Docusaurus portfolio and blog setup',
        'Markdown technical documentation',
        'Custom React components',
      ],
    },
    {
      name: 'Python',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Python.svg'),
      usageDetails: [
        'Automation and utility scripts',
        'REST API development',
        'Automated testing',
      ],
    },
    {
      name: 'Shell Scripting',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
      usageDetails: [
        'Bash automation workflows',
        'Server and environment setup',
        'Log parsing and maintenance',
      ],
    },
    {
      name: 'YAML',
      iconSrc: useBaseUrl('/img/portofolio/Skil card Yaml.svg'),
      usageDetails: [
        'GitHub Actions workflow files',
        'Docker Compose configurations',
        'Declarative configuration',
      ],
    },
    {
      name: 'Docker & Containers',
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
        'Reusable GitHub Actions',
        'Push, pull request and scheduled workflows',
        'Automated deployments',
      ],
    },
    {
      name: 'IT Security',
      iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
      usageDetails: [
        'OWASP vulnerability analysis',
        'Secret management using environment variables',
        'Container and pipeline hardening',
      ],
    },
  ];

  // Featured DevSecOps projects linked to documentation and GitHub repositories.
  const projects: ProjectItem[] = [
    {
      id: 'v-server-setup',
      title: 'V-Server Setup',
      imageSrc: useBaseUrl('/img/portofolio/V-Server-Setup.jpg'),
      tags: [
        {
          label: 'Linux Server',
          iconSrc: useBaseUrl('/img/portofolio/Linux.jpg'),
        },
        {
          label: 'SSH',
          iconSrc: useBaseUrl('/img/portofolio/SSH.jpg'),
        },
        {
          label: 'Nginx Web Server',
          iconSrc: useBaseUrl('/img/portofolio/nginx.jpg'),
        },
      ],
      description:
        'Configure a Linux-based virtual server to host a custom HTML page using Nginx. The project documentation provides step-by-step instructions to reproduce the server setup, including SSH key-based authentication, web server configuration and Git installation.',
      docsUrl: useBaseUrl('docs/projects/v-server'),
      githubUrl:
        'https://github.com/Erikogeek/MY-DSO-BLOG/tree/feature/v-server-setup',
    },
    {
      id: 'baby-tools',
      title: 'Baby Tools',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt5.png'),
      tags: [
        {
          label: 'Python',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Python.svg'),
        },
        {
          label: 'Django',
          iconSrc: useBaseUrl('/img/portofolio/django.jpg'),
        },
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
        {
          label: 'Git',
          iconSrc: useBaseUrl('/img/portofolio/git.jpg'),
        },
      ],
      description:
        'Enhance the Baby Tools World e-commerce application by implementing product tagging functionality. The project involves creating a new Tag model and integrating it into the Django admin interface.',
      docsUrl: useBaseUrl('docs/projects/baby-tools-world'),
      githubUrl: 'https://github.com/Erikogeek/baby-tools-world',
    },
    {
      id: 'conduit-deployment',
      title: 'Conduit Deployment',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt4.png'),
      tags: [
        {
          label: 'CI/CD Pipeline',
          iconSrc: useBaseUrl('/img/portofolio/CD.svg'),
        },
        {
          label: 'Docker Compose',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Container.svg'),
        },
        {
          label: 'YAML',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Yaml.svg'),
        },
        {
          label: 'Shell Scripting',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
      ],
      description:
        'Deploy a full-stack web application consisting of a Django backend, Angular frontend and PostgreSQL database. The CI/CD pipeline uses GitHub Actions to build and deliver Docker images to a cloud-based virtual machine, where they are deployed via SSH using Docker Compose.',
      docsUrl: useBaseUrl('docs/projects/conduit-deployment'),
      githubUrl: 'https://github.com/Erikogeek/Conduit-Deployment',
    },
    {
      id: 'truck-signs-api',
      title: 'Truck Signs API',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt3.png'),
      tags: [
        {
          label: 'Python',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Python.svg'),
        },
        {
          label: 'Shell Scripting',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
        {
          label: 'Docker',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Container.svg'),
        },
      ],
      description:
        'An online store for customizable truck lettering, offering pre-designed vinyl lettering and user-uploaded designs. The project focuses on deploying the Django API and PostgreSQL database using Docker Compose.',
      docsUrl: useBaseUrl('docs/projects/truck-signs-api'),
      githubUrl: 'https://github.com/Erikogeek/truck-signs-api/',
    },
    {
      id: 'juice-shop-meister',
      title: 'Juice Shop Meister',
      imageSrc: useBaseUrl('/img/portofolio/Owasp Juice Shop.png'),
      tags: [
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
        {
          label: 'Shell Scripting',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
        {
          label: 'HTML',
          iconSrc: useBaseUrl('/img/portofolio/Skil card HTML.svg'),
        },
      ],
      description:
        'A hands-on DevSecOps project focused on exploring the OWASP Juice Shop application, identifying and exploiting security vulnerabilities, and learning how to mitigate common web application security risks.',
      docsUrl: useBaseUrl('docs/projects/juice-shop-master'),
      githubUrl:
        'https://github.com/Erikogeek/MY-DSO-BLOG/tree/main/Juice%20Shop%20Master',
    },
    {
      id: 'minecraft',
      title: 'Project Minecraft',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt6.png'),
      tags: [
        {
          label: 'YAML',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Yaml.svg'),
        },
        {
          label: 'Shell Scripting',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
        {
          label: 'IT Security',
          iconSrc: useBaseUrl('/img/portofolio/Skil card IT Security.svg'),
        },
        {
          label: 'Docker',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Container.svg'),
        },
      ],
      description:
        'Configure and host a Minecraft game server using containerization. The project focuses on persistent data storage, external application configuration, and troubleshooting containerized applications.',
      docsUrl: useBaseUrl('docs/projects/minecraft-server'),
      githubUrl: 'https://github.com/Erikogeek/MinecraftServer',
    },
    {
      id: 'wordpress-hosten',
      title: 'WordPress Hosting',
      imageSrc: useBaseUrl('/img/portofolio/img_Projekt2.png'),
      tags: [
        {
          label: 'Docker',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Container.svg'),
        },
        {
          label: 'YAML',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Yaml.svg'),
        },
        {
          label: 'Git',
          iconSrc: useBaseUrl('/img/portofolio/git.jpg'),
        },
        {
          label: 'Shell Scripting',
          iconSrc: useBaseUrl('/img/portofolio/Skil card Shell scripting.svg'),
        },
      ],
      description:
        'Containerize, configure and deploy a WordPress instance using Docker Compose. The project explores containerization, application configuration, interaction with supporting services, and declarative application management.',
      docsUrl: useBaseUrl('docs/projects/wordpress'),
      githubUrl: 'https://github.com/Erikogeek/Wordpress',
    },
  ];

  // External contact methods.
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
          profileImageSrc={useBaseUrl('/img/portofolio/profile.jpg')}
          profileImageAlt="Portrait of Eric Fouedjio"
        />

        <MySkills title="My skills" skills={skills} />

        <MyProjectHighlights
          title="My project highlights"
          projects={projects}
          moreProjectsUrl={useBaseUrl('/docs/projects/v-server')}
        />

        <Contact
          title="Contact me"
          introText="Feel free to reach out regarding opportunities in:"
          bulletPoints={[
            'DevSecOps or Cloud Engineering',
            'CI/CD pipeline automation and container security',
            'Remote work and relocation opportunities',
          ]}
          closingHeadline="Looking forward to hearing from you!"
          links={contactLinks}
        />
      </main>

      <Footer
        copyrightText="© Eric Fouedjio 2026"
        legalNoticeLabel="Legal notice"
        legalNoticeHref={useBaseUrl('/legal-notice')}
      />
    </div>
  );
}
