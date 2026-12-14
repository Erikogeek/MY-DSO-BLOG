# My Developer Blog & DevSecOps Portfolio (`MY-DSO-BLOG`)

This website is built using [Docusaurus](https://docusaurus.io), a modern static website generator, and extends the existing developer blog with a modular, responsive **React & TypeScript Portfolio** hosted on **GitHub Pages**.

---

## Table of Contents

- [Repository Description](#repository-description)
- [Repository Files & Structure](#repository-files--structure)
- [Quickstart](#quickstart)
  - [Prerequisites](#prerequisites)
  - [How to Start](#how-to-start)
  - [SSH Key Setup for GitHub](#ssh-key-setup-for-github)
- [Usage & Configuration](#usage--configuration)
  - [Customizing Portfolio Sections](#customizing-portfolio-sections)
  - [Adding Assets, Docs & Blog Posts](#adding-assets-docs--blog-posts)
  - [Environment Variables & Docusaurus Config](#environment-variables--docusaurus-config)
- [Git Workflow & CLI Commands Reference](#git-workflow--cli-commands-reference)
  - [Creating Feature Branches & Pull Requests](#creating-feature-branches--pull-requests)
  - [NPM Development, Build & Test Commands](#npm-development-build--test-commands)
- [Building the Project](#building-the-project)
- [Running Tests](#running-tests)
- [Deployment](#deployment)
  - [Deploy to GitHub Pages (Automated CI/CD)](#deploy-to-github-pages-automated-cicd)
  - [Manual Deployment to GitHub Pages](#manual-deployment-to-github-pages)
  - [Deploying using NGINX](#deploying-using-nginx)
- [Security & Code Conventions](#security--code-conventions)

---

## Repository Description

The purpose of this repository is to host a personal DevSecOps portfolio alongside a technical Docusaurus blog and project documentation. Originally initialized from the Developer Akademie project package and migrated to `MY-DSO-BLOG`, it enables rapid local development, modular React component architecture, automated unit testing, and continuous deployment to GitHub Pages or NGINX.

Key features:
- **Six Modular Portfolio Sections:** `Header`, `Hero`, `MySkills`, `MyProjectHighlights`, `Contact`, and `Footer`, assembled in `src/pages/index.tsx`.
- **Interactive UI:** Hover/focus skill detail cards (*"How I used this skill"*) and a dynamic project highlight switcher linking directly to `/docs` documentation pages and GitHub repositories.
- **Automated CI/CD & Quality Gates:** TypeScript strict typechecking (`npm run typecheck`), Jest unit tests (`npm test`), and automated GitHub Pages deployment via GitHub Actions.

---

## Repository Files & Structure

Every directory and file present in this repository is listed and described below:

```text
.
├── .github/
│   └── workflows/
│       ├── check-open-pr.yaml          # CI check verifying that feature branches have an open Pull Request
│       ├── create-pr.yaml              # Automates Pull Request creation when pushing to feature branches
│       ├── deploy.yaml                 # Runs typecheck, Jest tests, Docusaurus build, and deploys to GitHub Pages
│       └── main.yml                    # Main CI/CD workflow triggering deploy.yaml on push/PR to main
├── blog/                               # Markdown blog posts for the Docusaurus blog
├── docs/                               # Markdown project documentation referenced in sidebars.ts
├── src/
│   ├── components/
│   │   ├── header/
│   │   │   ├── index.tsx               # Sticky navigation bar component (Header)
│   │   │   └── header.module.css       # Scoped CSS Module for Header
│   │   ├── hero/
│   │   │   ├── index.tsx               # Hero banner with introduction, CTA button, and portrait (Hero)
│   │   │   └── hero.module.css         # Scoped CSS Module for Hero
│   │   ├── my-skills/
│   │   │   ├── index.tsx               # Responsive skill grid with hover usage details (MySkills)
│   │   │   └── my-skills.module.css    # Scoped CSS Module for MySkills
│   │   ├── my-project-highlights/
│   │   │   ├── index.tsx               # Interactive project showcase switcher (MyProjectHighlights)
│   │   │   └── my-project-highlights.module.css # Scoped CSS Module for MyProjectHighlights
│   │   ├── contact/
│   │   │   ├── index.tsx               # Contact section with opportunities and social links (Contact)
│   │   │   └── contact.module.css      # Scoped CSS Module for Contact
│   │   ├── footer/
│   │   │   ├── index.tsx               # Footer with smooth scroll-to-top button and legal link (Footer)
│   │   │   └── footer.module.css       # Scoped CSS Module for Footer
│   │   ├── HomepageFeatures/           # Default Docusaurus starter component (preserved)
│   │   └── tests/
│   │       └── portofolio.test.tsx     # Jest & React Testing Library unit tests for all 6 sections
│   ├── css/
│   │   └── custom.css                  # Global Docusaurus Infima theme overrides
│   └── pages/
│       ├── index.tsx                   # Main portfolio landing page assembling all sections
│       ├── index.module.css            # Base typography and smooth scrolling styles for index.tsx
│       └── markdown-page.md            # Default Docusaurus sample Markdown page
├── static/
│   └── img/
│       ├── portofolio/                 # Portfolio skill cards (.svg), social icons, screenshots (.png), and profile photo
│       └── *.svg / *.png / *.ico       # Default Docusaurus branding images and favicon
├── .gitignore                          # Excludes node_modules, build outputs, and .env files from Git
├── docusaurus.config.ts                # Main Docusaurus configuration (URL, baseUrl, navbar, footer, presets)
├── example.env                         # Template for environment variables copied to .env during CI builds
├── jest.config.js                      # Jest configuration for jsdom, ts-jest, and CSS Module mapping
├── jest.setup.ts                       # Jest DOM test matcher setup (@testing-library/jest-dom)
├── package.json                        # Project metadata, npm scripts, and dependencies
├── package-lock.json                   # Deterministic dependency lockfile for npm ci
├── README.md                           # Project documentation (this file)
├── sidebars.ts                         # Sidebar navigation configuration for /docs
└── tsconfig.json                       # TypeScript compiler configuration extending @docusaurus/tsconfig
```

---

## Quickstart

### Prerequisites

- **Node.js** `v20.0.0` or later (LTS recommended)
- **npm** `v10.0.0` or later
- **Git** with configured SSH access to GitHub
- **Docker** (only required if deploying via NGINX container)

### How to Start

1. **Clone the repository to your local machine:**
   ```bash
   git clone git@github.com:Erikogeek/MY-DSO-BLOG.git
   cd MY-DSO-BLOG
   ```

2. **Open the project in Visual Studio Code (optional):**
   ```bash
   code .
   ```

3. **Install exact project dependencies:**
   ```bash
   npm ci
   ```

4. **Create a local `.env` file from `example.env`:**
   ```bash
   cp example.env .env
   ```

5. **Start the local development server:**
   ```bash
   npm start
   ```
   Open `http://localhost:3000/MY-DSO-BLOG/` in your browser. Changes to React components or Markdown files trigger automatic hot-reloading.

### SSH Key Setup for GitHub

1. **Generate an Ed25519 SSH key pair:**
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   ```
   - `-t ed25519`: Specifies the modern, secure Ed25519 algorithm.
   - `-C`: Adds your email address as a label.

2. **Verify the generated key files inside `~/.ssh/` (e.g., `C:\Users\<username>\.ssh\`):**
   - `id_ed25519`: Private key (**never share or commit this file**).
   - `id_ed25519.pub`: Public key (added to GitHub under **Settings → SSH and GPG keys**).

3. **Display your public key:**
   ```bash
   cat ~/.ssh/id_ed25519.pub
   ```

---

## Usage & Configuration

### Customizing Portfolio Sections

All portfolio content is centrally configured via strictly typed arrays and props inside **`src/pages/index.tsx`**:
- **Navigation Links (`navItems`):** Add, edit, or remove anchor links (`#about-me`, `#my-skills`, `#my-projects`, `#contact`) or internal routes (`/blog`).
- **Hero Section (`<Hero />`):** Modify `greeting`, `name`, `role`, `description`, `ctaLabel`, `ctaHref`, and `profileImageSrc`.
- **Technical Skills (`skills`):** Add, edit, or remove `SkillItem` objects (`name`, `iconSrc`, and `usageDetails` bullet points displayed when hovering or focusing a card).
- **Project Highlights (`projects`):** Add or update `ProjectItem` entries (`id`, `title`, `imageSrc`, `tags`, `description`, `docsUrl`, and `githubUrl`).
- **Contact Links (`contactLinks`):** Update email (`mailto:`) or external social profile URLs (GitHub, LinkedIn, Xing).

### Adding Assets, Docs & Blog Posts

- **Portfolio Images & Icons:** Place custom icons and screenshots inside `static/img/portofolio/` and reference them with `useBaseUrl('/img/portofolio/<filename>')` so paths resolve properly under `/MY-DSO-BLOG/`.
- **Documentation:** Add Markdown files to `docs/` and link them from `projects` via `docsUrl: useBaseUrl('/docs/<slug>')`.
- **Blog Posts:** Add Markdown files to `blog/`; Docusaurus automatically generates routes and RSS feeds.

### Environment Variables & Docusaurus Config

- **Environment Variables:** Store sensitive values or runtime configuration in `.env` (using `example.env` as a template). Never commit `.env` or secrets to Git.
- **Docusaurus Configuration (`docusaurus.config.ts`):** Configure `url: 'https://github.io'`, `baseUrl: '/MY-DSO-BLOG/'`, `organizationName: 'Erikogeek'`, and `projectName: 'MY-DSO-BLOG'`.

---

## Git Workflow & CLI Commands Reference

### Creating Feature Branches & Pull Requests

Every feature or component in this repository is developed on an isolated `feature/*` branch and merged into `main` via a Pull Request:

```bash
# 1. Check your current branch (* indicates active branch)
git branch

# 2. Switch to main and fetch the latest remote changes
git switch main
git pull origin main

# 3. Create and switch to a new feature branch
git switch -c feature/<feature-name>

# 4. Inspect modified and untracked files
git status

# 5. Stage files and commit changes with a descriptive message
git add <path-or-file>
git commit -m "feat: describe your modification"

# 6. Push the feature branch to GitHub
git push -u origin feature/<feature-name>
```

After pushing, open GitHub, click **Compare & pull request**, add a clear summary of your changes, create the Pull Request, and merge it into `main`.

### NPM Development, Build & Test Commands

```bash
# Install dependencies cleanly from package-lock.json
npm ci

# Start local development server with hot-reload
npm start

# Run TypeScript strict compiler check (without emitting files)
npm run typecheck

# Run Jest unit tests for all React portfolio components
npm test

# Build optimized static production files into build/
npm run build

# Serve the production build locally for verification
npm run serve

# Clear Docusaurus generated cache and temporary files
npm run clear
```

---

## Building the Project

Before pushing changes or deploying, verify that TypeScript compiles cleanly and the production bundle builds without broken links:

```bash
npm run typecheck
npm run build
```

To inspect the generated production site locally:

```bash
npm run serve
```

---

## Running Tests

Automated component unit tests are implemented using **Jest** and **React Testing Library** in `src/components/tests/portofolio.test.tsx`. They verify rendering, link attributes, interactive project tab switching, and scroll-to-top behavior across all six portfolio sections.

Execute the test suite:
```bash
npm test
```

---

## Deployment

### Deploy to GitHub Pages (Automated CI/CD)

This repository automatically builds, tests, and deploys to **GitHub Pages** via `.github/workflows/main.yml` and `.github/workflows/deploy.yaml` whenever changes are pushed or merged into `main`:

1. Ensure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** in your GitHub repository.
2. Push or merge a Pull Request into `main`.
3. GitHub Actions automatically executes:
   - `npm install --frozen-lockfile`
   - `cp example.env .env`
   - `npm run typecheck`
   - `npm test`
   - `npm run build`
   - Deploys the artifact to `https://github.io`.

### Manual Deployment to GitHub Pages

If you ever need to trigger a manual deployment from your local machine:

```bash
# Deploy using SSH
USE_SSH=true npm run deploy

# Or deploy using HTTPS credentials
GIT_USER=Erikogeek npm run deploy
```

### Deploying using NGINX

To serve the static `build/` output with NGINX (e.g., on a Linux V-Server or inside a Docker container):

1. Build the static site:
   ```bash
   npm run build
   ```
2. Copy the contents of `build/` to your NGINX web root (e.g., `/var/www/my-dso-blog/`) and configure NGINX:
   ```nginx
   server {
       listen 80;
       server_name _;
       root /var/www/my-dso-blog;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

---

## Security & Code Conventions

- **Secret Hygiene:** No SSH keys, passwords, API tokens, or private IP addresses are stored in the repository. Sensitive values are injected exclusively via environment variables (`.env` is excluded via `.gitignore`).
- **Pull Request Discipline:** All features were developed in separate `feature/*` branches and merged into `main` through Pull Requests.
- **Component & TypeScript Standards:**
  - Every section resides in a `kebab-case` directory under `src/components/` with `index.tsx` (`PascalCase` component) and a scoped `<component>.module.css` file.
  - Explicit TypeScript `interface` definitions are used throughout; `any` is strictly avoided.
