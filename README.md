<div align="center">
  <a href="https://aydev.site">
    <img src="docs/readme-banner.svg" alt="aydev. — personal portfolio" width="880" />
  </a>

  <h3>Building for better.</h3>

Personal software engineering portfolio by Aydin Gursoy.

<a href="https://aydev.site">Website</a> ·
<a href="https://github.com/aygurs">GitHub</a> ·
<a href="https://www.linkedin.com/in/aydin-gursoy/">LinkedIn</a> ·
<a href="mailto:hello@aydev.site">Contact</a>

  <br />

![React](https://img.shields.io/badge/React-13243a?style=flat-square&logo=react&logoColor=86ccff)
![TypeScript](https://img.shields.io/badge/TypeScript-13243a?style=flat-square&logo=typescript&logoColor=86ccff)
![Vite](https://img.shields.io/badge/Vite-13243a?style=flat-square&logo=vite&logoColor=86ccff)
![GSAP](https://img.shields.io/badge/GSAP-13243a?style=flat-square&logo=gsap&logoColor=86ccff)
![Lenis](https://img.shields.io/badge/Lenis-13243a?style=flat-square&logoColor=86ccff)
![CSS Modules](https://img.shields.io/badge/CSS%20Modules-13243a?style=flat-square&logo=cssmodules&logoColor=86ccff)

</div>

## About

This portfolio brings together my professional software engineering experience, personal projects and notes from my journey into tech. It reflects my interest in building useful, thoughtful technology across the web, embedded systems and beyond.

The site is built from scratch with a midnight navy and ice-blue visual identity, a focus on responsive layouts and lightweight, purposeful interaction.

## Features

- Responsive sticky profile and experience sections.
- Compact selected projects with replaceable cover images and direct GitHub links.
- Scroll-linked reveals, a direction-aware name marquee and animated ambient background.
- Magnetic navigation, a keyboard-friendly drawer and liquid-fill buttons.
- Smooth wheel scrolling, a slim native ice-blue scrollbar on desktop, native touch input and reduced-motion support.
- Animated expandable journal with magnetic controls, locally hosted technology icons, local UK time and one-click email copying.

Toolkit icon credits: [docs/icon-credits.md](docs/icon-credits.md).

## Technology

| Technology           | Used for                                     |
| -------------------- | -------------------------------------------- |
| React + TypeScript   | Components, types and interaction            |
| Vite                 | Development and production builds            |
| CSS Modules          | Component styling and responsive layout      |
| GSAP + ScrollTrigger | Entrance, drawer and scroll-linked animation |
| Lenis                | Smooth wheel scrolling                       |
| Geist (Fontsource)   | Locally hosted typography                    |

## Getting started

```bash
npm ci
npm run dev
```

Build and preview the production site:

```bash
npm run build
npm run preview
```

## Make changes

| Location                     | Purpose                                    |
| ---------------------------- | ------------------------------------------ |
| `src/components/`            | Sections and shared UI components          |
| `src/components/animations/` | Shared animation hooks and components      |
| `src/data/portfolio.ts`      | Skills, experience and project information |
| `src/data/journal.ts`        | Journal entries                            |
| `src/data/contact.ts`        | Email and social links                     |
| `src/styles/global.css`      | Shared palette, typography and scroll lock |
| `public/projects/`           | Project cover images                       |
| `public/portrait-*.webp`      | Responsive profile portrait variants       |
| `public/robots.txt`           | Search engine crawler instructions         |

---

<div align="center">
  <sub>Designed and developed by Aydin Gursoy · aydev.</sub>
</div>
