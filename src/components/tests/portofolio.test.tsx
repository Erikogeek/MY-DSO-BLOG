import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Header from '../header';
import Hero from '../hero';
import MySkills from '../my-skills';
import MyProjectHighlights from '../my-project-highlights';
import Contact from '../contact';
import Footer from '../footer';

describe('Portfolio Components', () => {
  test('Header renders all navigation links and mobile menu toggle', () => {
    render(
      <Header
        navItems={[
          { label: 'About me', href: '#about-me' },
          { label: 'My skills', href: '#my-skills' },
        ]}
      />
    );
    expect(screen.getByText('About me')).toHaveAttribute('href', '#about-me');
    expect(screen.getByText('My skills')).toHaveAttribute('href', '#my-skills');
    expect(
      screen.getByRole('button', { name: 'Toggle navigation menu' })
    ).toBeInTheDocument();
  });

  test('Hero renders name, role, description, CTA, and profile image', () => {
    render(
      <Hero
        greeting="Hey there."
        name="Eric Fouedjio"
        role="DevSecOps Engineer"
        description="Building secure pipelines."
        ctaLabel="Contact me"
        ctaHref="#contact"
        profileImageSrc="/img/portofolio/profile.jpg"
        profileImageAlt="Portrait photo"
      />
    );
    expect(screen.getByRole('heading', { name: 'Eric Fouedjio' })).toBeInTheDocument();
    expect(screen.getByText('DevSecOps Engineer')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Contact me' })).toHaveAttribute('href', '#contact');
    expect(screen.getByAltText('Portrait photo')).toBeInTheDocument();
  });

  test('MySkills renders skill cards and usage details', () => {
    render(
      <MySkills
        title="My skills"
        skills={[
          {
            name: 'Python',
            iconSrc: '/img/portofolio/python.svg',
            usageDetails: ['Automation scripts', 'REST APIs'],
          },
        ]}
      />
    );
    expect(screen.getAllByText('Python').length).toBeGreaterThan(0);
    expect(screen.getAllByText('Automation scripts').length).toBeGreaterThan(0);
  });

  test('MyProjectHighlights switches active project on tab click', () => {
    render(
      <MyProjectHighlights
        title="My project highlights"
        moreProjectsUrl="/docs/category/projects"
        projects={[
          {
            id: 'p1',
            title: 'Project One',
            imageSrc: '/img/p1.png',
            tags: [{ label: 'Python', iconSrc: '/img/py.svg' }],
            description: 'First project description',
            docsUrl: '/docs/p1',
            githubUrl: 'https://github.com',
          },
          {
            id: 'p2',
            title: 'Project Two',
            imageSrc: '/img/p2.png',
            tags: [{ label: 'Docker', iconSrc: '/img/docker.svg' }],
            description: 'Second project description',
            docsUrl: '/docs/p2',
            githubUrl: 'https://github.com',
          },
        ]}
      />
    );

    const p1Tab = screen.getByRole('button', { name: '1. Project One' });
    const p2Tab = screen.getByRole('button', { name: '2. Project Two' });

    expect(p1Tab.className).toContain('activeTab');
    expect(screen.getAllByText('First project description').length).toBeGreaterThan(0);

    fireEvent.click(p2Tab);
    expect(p2Tab.className).toContain('activeTab');
    expect(screen.getAllByText('Second project description').length).toBeGreaterThan(0);
  });

  test('Contact renders opportunities and external links', () => {
    render(
      <Contact
        title="Contact me"
        introText="Reach out:"
        bulletPoints={['DevSecOps roles']}
        closingHeadline="Looking forward!"
        links={[
          {
            label: 'GitHub',
            href: 'https://github.com',
            iconSrc: '/img/github.svg',
          },
        ]}
      />
    );
    expect(screen.getByText('DevSecOps roles')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /GitHub/i })).toHaveAttribute(
      'href',
      'https://github.com'
    );
  });

  test('Footer renders copyright, legal link, and triggers smooth scroll-to-top', () => {
    window.scrollTo = jest.fn();
    render(
      <Footer
        copyrightText="© Eric Fouedjio 2025"
        legalNoticeLabel="Legal notice"
        legalNoticeHref="/legal-notice"
      />
    );
    expect(screen.getByText('© Eric Fouedjio 2025')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Scroll to top' }));
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
  });
});
