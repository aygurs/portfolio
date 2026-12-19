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

This is my personal portfolio, where I share what I've been working on, my experience as a software engineer and things I've learnt along the way.

I built it from scratch using React and TypeScript. I wanted to give the site a bit of personality through its design and animations, whilst making sure it's easy to use, fast and accessible.

## Lighthouse results

<div align="center">
  <img src="docs/lighthouse-scores.webp" alt="Lighthouse audit: 100 Performance, 100 Accessibility, 100 Best Practices and 100 SEO" width="880" />
</div>

I wanted to make sure the animations didn't come at the cost of performance, so I spent some time optimising the site. I'm really happy with the results: **100 in all four Lighthouse categories**, with a performance score of 100 on both desktop and mobile.

| Metric | Desktop | Mobile |
| :--- | ---: | ---: |
| Performance | 100 | 100 |
| First Contentful Paint (FCP) | 0.4 s | 0.9 s |
| Largest Contentful Paint (LCP) | 0.4 s | 0.9 s |
| Total Blocking Time (TBT) | 0 ms | 70 ms |
| Cumulative Layout Shift (CLS) | 0.006 | 0 |
| Speed Index | 0.7 s | 1.4 s |

<details>
  <summary>View desktop performance report</summary>
  <img src="docs/lighthouse-desktop.webp" alt="Desktop Lighthouse performance report showing a score of 100 and the metrics listed above" width="880" />
</details>

<details>
  <summary>View mobile performance report</summary>
  <img src="docs/lighthouse-mobile.webp" alt="Mobile Lighthouse performance report showing a score of 100 and the metrics listed above" width="880" />
</details>

*Lighthouse results from the screenshots shared on 19 December 2026. These scores are from individual lab tests and can vary. A score of 100 for accessibility doesn’t mean the site has been fully audited for accessibility.*

## What's on the site?

- A little welcome animation featuring greetings in different languages.
- A scrolling name marquee, subtle background and cursor spotlight.
- A bit about me, my toolkit, work experience and personal projects.
- A journal where I can share things I've learnt and what I've been up to.
- A side menu with animated navigation, as well as a footer with my local time and an easy way to copy my email.

## A few things I focused on

I wanted this project to be more than just a nice-looking portfolio. Here are some of the things I paid particular attention to whilst building it.

### Accessibility

I wanted the site to be usable without a mouse and to work for people who prefer less motion.

- Added a skip-to-content link, semantic HTML and clear labels for interactive elements.
- Used a native dialog for the side menu, which helps manage keyboard focus and can be closed with the Escape key.
- Made the journal entries and navigation keyboard accessible, with visible focus indicators.
- Respected `prefers-reduced-motion` by default, with a lightning-bolt toggle so visitors can turn animations off or back on. The site remembers their choice.
- Hid purely decorative graphics from assistive technology where appropriate.

### Performance

There are quite a few animations across the site, so keeping them lightweight was important to me.

- Resized and converted the project images to WebP, bringing their combined size down from around 921 KiB to just 23 KiB.
- Used responsive portrait images with `srcSet` and `sizes` so devices don't have to download an unnecessarily large image.
- Used lazy loading, asynchronous image decoding and explicit image dimensions to reduce unnecessary loading work and layout shifts.
- Hosted Geist locally and used lightweight SVG technology icons.
- Paused the scrolling name animation when it's offscreen, kept the ambient gradient static and stopped the spotlight updates when the page is hidden.
- Used `requestAnimationFrame` and transform-based animations to keep the cursor spotlight lightweight.
- Added a short, local frame-delivery check that suggests turning off animations when scrolling is consistently slow, without changing the visitor's preferences.
- Kept touch scrolling native and reserved space for the scrollbar so the layout doesn't jump when opening the menu.

### Code organisation

I tried to keep the code easy to follow and make it straightforward to add new content in the future.

- Kept strict TypeScript enabled to catch type-related issues during development and builds.
- Created reusable React components and custom hooks rather than repeating the same logic. A shared motion context keeps the animation preference consistent across the site.
- Used CSS Modules to keep component styles separate, with shared CSS variables for colours and spacing.
- Kept the project, experience, toolkit, journal and contact data separate from the components that display it.
- Cleaned up event listeners, timers, observers and animations when they're no longer needed.
- Added ESLint and Playwright regression tests for desktop and mobile layouts, navigation, journal entries and motion preferences.

### SEO and social sharing

I also wanted the site to be easy to find and look presentable when someone shares it.

- Added page metadata, a canonical URL, a sitemap and a `robots.txt` file.
- Used JSON-LD structured data to help search engines understand who the portfolio belongs to.
- Created a custom Open Graph image for sharing the site.
- Verified the domain through Google Search Console.

## Technology

| Technology | Used for |
| :--- | :--- |
| React + TypeScript | Components, types and interaction |
| Vite | Development and production builds |
| CSS Modules | Component styling and responsive layouts |
| GSAP + ScrollTrigger | Intro, drawer and scroll-linked animation |
| Lenis | Smooth wheel scrolling |
| Geist (Fontsource) | Locally hosted typography |

Toolkit icon credits: [docs/icon-credits.md](docs/icon-credits.md).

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

## Code quality and testing

Run ESLint to check the TypeScript, React hooks and test code:

```bash
npm run lint
```

Install the Playwright Chromium browser once, then run the regression tests:

```bash
npx playwright install chromium
npm test
```

The tests build the site and start a local production preview automatically. They cover both desktop and mobile viewport sizes.

## Deployment

I host my portfolio on GitHub Pages at [aydev.site](https://aydev.site/). Whenever I push changes to `main`, GitHub Actions installs the dependencies, builds the site with Vite and deploys the contents of `dist/` automatically.

The deployment workflow is in [`.github/workflows/`](.github/workflows/).

---

<div align="center">
  <sub>Designed and developed by Aydin Gursoy · aydev.</sub>
</div>
