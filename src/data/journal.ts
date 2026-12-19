// Draft copy for the portfolio; edit before publication.
export type JournalEntry = {
  category: string;
  date: string;
  title: string;
  summary: string;
  body: string;
  links?: { label: string; url: string }[];
};

export const journalEntries: JournalEntry[] = [
  {
    category: 'Milestone',
    date: 'October 2026',
    title: 'Obtained the Microsoft Azure Fundamentals Certification',
    summary:
      'Earned the Microsoft Azure Fundamentals (AZ-900) certification to deepen my understanding of cloud computing.',
    body: "I've spent a lot of time building applications, but I also wanted to understand the infrastructure they run on. Studying for AZ-900 gave me a starting point for understanding how cloud services, networking and security fit together. There's still a lot I'd like to learn in this area!",
    links: [
      {
        label: 'View my certification',
        url: 'https://learn.microsoft.com/en-gb/users/aydev/credentials/60f623615bdca86a',
      },
    ],
  },
  {
    category: 'Career',
    date: 'September 2026 - December 2026',
    title: 'A new chapter at SharkNinja',
    summary:
      'Worked on international storefronts, Salesforce API integration and automated testing for new SF Next sites.',
    body: "SharkNinja gave me the chance to work on a different kind of software. Alongside fixing bugs and integrating Salesforce APIs on existing SFRA storefronts, I worked on internal projects and helped support the rollout of new SF Next sites through end-to-end testing with Playwright and QA Wolf. Working with QA and DevOps engineers also gave me a better understanding of what goes into maintaining and releasing software across different markets.",
  },
  {
    category: 'Career',
    date: 'July 2025 – September 2026',
    title: 'Building Zebra Nucleus at Zebra Technologies',
    summary:
      'Developed features for Zebra Nucleus and contributed to cross-platform design systems and automated testing.',
    body: "One of my biggest opportunities at Zebra was taking ownership of around 95% of the frontend implementation for Device Tags in Nucleus. I got to see a feature through from development to testing and release, rather than just working on one part of it. I also contributed reusable Lit and Flutter components to the Zeta design system for web and Flutter, integrated backend APIs, fixed over 30 bugs and wrote automated tests. It gave me experience in both building new features and making existing software better.",
    links: [
      {
        label: 'Explore Zebra Nucleus',
        url: 'https://www.zebra.com/gb/en/software/zebra-nucleus.html',
      },
      {
        label: 'Read my Zeta engineering articles',
        url: 'https://design.zebra.com/blog/authors/aygurs/',
      },
    ],
  },
  {
    category: 'Talk',
    date: 'February 2026',
    title: 'Speaking at GDG Android / U Tech in Nantes',
    summary:
      'Presented an enterprise IoT project involving camera integration, Zebra Aurora and Docker.',
    body: "One of the things I enjoy about IoT is seeing software interact with the physical world. I had the opportunity to share some of our work at a GDG Android and U Tech event in Nantes. I spoke about how enterprise cameras, Zebra Aurora and Docker-based services come together in a connected system. It was also a chance to explain technical work to an audience outside my own team.",
    links: [
      { label: 'Watch the event recording', url: 'https://www.youtube.com/live/9lQnT3RBbeA' },
    ],
  },
  {
    category: 'Talk',
    date: 'January 2026',
    title: 'Internal AI talk: Responsible AI for junior developers',
    summary:
      'Spoke about responsible AI usage for junior developers at Zebra’s three-day UX festival.',
    body: "As someone early in my engineering career, I care about understanding the code I write and not just getting it to work. I used this talk to explore how we can make use of AI without losing the opportunity to learn, think critically and solve problems ourselves. It's something I try to keep in mind in my own development too.",
  },
  {
    category: 'Achievement',
    date: 'November 2025',
    title: 'Top 6 at the Bincom GenAI Hackathon',
    summary:
      'Placed in the top six out of more than 400 participants at the 2025 hackathon.',
    body: "The Bincom GenAI Hackathon was a chance to step outside my usual development work and explore what I could build with generative AI. Making it into the top six out of more than 400 participants was something I was really pleased with, especially while still developing my skills as an engineer.",
    links: [
      {
        label: 'Read the hackathon post',
        url: 'https://www.linkedin.com/feed/update/urn:li:share:7310492798728732673/',
      },
    ],
  },
  {
    category: 'Achievement',
    date: 'During veterinary studies',
    title: 'Two-time Student of the Year at Trakia University',
    summary: 'Ranked first among more than 100 peers and received Student of the Year twice.',
    body: "Before becoming a software engineer, I spent four years studying veterinary medicine. Being named Student of the Year twice is something I'm still proud of. Although I've since changed career paths, my curiosity about how things work, my love of learning and my care for animals haven't changed.",
  },
];
