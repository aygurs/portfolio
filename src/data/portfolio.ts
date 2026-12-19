export const skillGroups = [
  {
    name: 'Languages',
    skills: [
      { name: 'TypeScript', icon: '/icons/tech/typescript.svg' },
      { name: 'JavaScript', icon: '/icons/tech/javascript.svg' },
      { name: 'Python', icon: '/icons/tech/python.svg' },
      { name: 'C++', icon: '/icons/tech/cplusplus.svg' },
      { name: 'Dart', icon: '/icons/tech/dart.svg' },
      { name: 'SQL', icon: '/icons/tech/sql.svg' },
    ],
  },
  {
    name: 'Frontend & mobile',
    skills: [
      { name: 'React', icon: '/icons/tech/react.svg' },
      { name: 'Next.js', icon: '/icons/tech/nextjs.svg' },
      { name: 'Lit', icon: '/icons/tech/lit.svg' },
      { name: 'Flutter', icon: '/icons/tech/flutter.svg' },
      { name: 'React Native', icon: '/icons/tech/reactnative.svg' },
    ],
  },
  {
    name: 'Backend & cloud',
    skills: [
      { name: 'Node.js', icon: '/icons/tech/nodejs.svg' },
      { name: 'Express', icon: '/icons/tech/express.svg' },
      { name: 'Azure', icon: '/icons/tech/azure.svg' },
      { name: 'SFCC', icon: '/icons/tech/salesforce.svg' },
    ],
  },
  {
    name: 'Testing & component development',
    skills: [
      { name: 'Playwright', icon: '/icons/tech/playwright.svg' },
      { name: 'Cypress', icon: '/icons/tech/cypress.svg' },
      { name: 'Storybook', icon: '/icons/tech/storybook.svg' },
    ],
  },
  {
    name: 'Embedded systems',
    skills: [
      { name: 'ESP8266', icon: '/icons/tech/esp8266.svg' },
      { name: 'PlatformIO', icon: '/icons/tech/platformio.svg' },
    ],
  },
  {
    name: 'Developer tools',
    skills: [
      { name: 'Git', icon: '/icons/tech/git.svg' },
      { name: 'Docker', icon: '/icons/tech/docker.svg' },
    ],
  },
];

// Keep the existing flat list available for the current toolkit component.
export const skills = skillGroups.flatMap((group) => group.skills);
export const jobs = [
  {
    name: 'SharkNinja',
    period: 'September 2026 - December 2026',
    role: 'Software Engineer Intern',
    description: 'E-commerce development across SFRA storefronts, Salesforce API integration, internal projects, and supporting SF Next launches and automated testing.',
  },
  {
    name: 'Zebra Technologies',
    period: 'July 2025 - September 2026',
    role: 'Software Engineer Intern',
    description:
      'React and TypeScript development for Zebra Nucleus, including backend API integration, reusable design system components and automated unit and end-to-end testing..',
  },
];
export const projects = [
  {
    id: 'hatchmosphere',
    name: 'Hatchmosphere',
    image: '/projects/hatchmosphere.webp',
    repository: 'https://github.com/aygurs/hatchmosphere',
    category: 'Embedded systems · IoT · Full-stack',
    description: 'A full-stack IoT application connecting real-world environmental sensor data with an interactive web experience.',
  },
  {
    id: 'the-card-table',
    name: 'The Card Table',
    image: '/projects/the-card-table.webp',
    repository: 'https://github.com/aygurs/the-card-table',
    category: 'Full-stack · Backend · Database',
    description: 'A full-stack platform for discovering and organising trading card events, with authentication, API endpoints and database management.',
  },
];
