import type { PortfolioData } from '../types/portfolio';

/**
 * Single source of truth for all portfolio content.
 * Edit text, links, projects, placeholders, and form configuration here.
 */
export const portfolioData: PortfolioData = {
  brand: {
    monogram: 'M',
    wordmark: 'Mika',
    copyrightOwner: 'Mika (Bhumika Chakraborty)',
  },

  navigation: [
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Journey', href: '#timeline' },
    { label: 'Achievements', href: '#achievements' },
    { label: 'Contact', href: '#contact' },
  ],

  socials: [
    {
      platform: 'github',
      label: 'GitHub',
      href: 'https://github.com/mika-glitch10',
      handle: '@mika-glitch10',
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/bhumika-chakraborty',
      handle: 'in/bhumika-chakraborty',
    },
    {
      platform: 'email',
      label: 'Email',
      href: 'mailto:bhumikac107@gmail.com',
      handle: 'bhumikac107@gmail.com',
    },
  ],

  hero: {
    name: 'Mika',
    fullName: 'Bhumika Chakraborty',
    badgeText: 'Seeking Full-Stack / Web Developer Internships',
    oneLineIntro:
      'Building full-stack AI applications, campus tools, and gig-economy platforms with clean architecture and measurable reliability.',
    animatedRoles: [
      'Full-Stack Web Developer',
      'B.Tech CSE Student',
      'AI/ML Application Builder',
      'Hackathon Prototyper',
    ],
    primaryCta: {
      label: 'View Projects',
      href: '#projects',
    },
    secondaryCta: {
      label: 'Get in Touch',
      href: '#contact',
    },
    statusCard: {
      eyebrow: 'CURRENT SNAPSHOT',
      title: 'B.Tech CSE (Software Engineering)',
      location: 'SRMIST, Kattankulathur · Kolkata',
      focus: 'React, TypeScript, FastAPI, Flask & LLM APIs',
      metrics: [
        { label: 'CGPA', value: '9.56' },
        { label: 'Class', value: '2029' },
        { label: 'Deployed', value: '3 Live Apps' },
      ],
    },
  },

  about: {
    eyebrow: '01 / ABOUT',
    title: 'Product-minded engineering from idea to deployed build.',
    summary:
      'Second-year B.Tech Computer Science Engineering student at SRM Institute of Science and Technology (CGPA 9.56), crafting full-stack AI products.',
    paragraphs: [
      'I focus on taking real-world workflows—from gig-worker contract review and medical supply redistribution to scoping ambiguous client briefs—and turning them into fast, testable web applications.',
      'Across three live deployments on Vercel, I have worked end-to-end with React, TypeScript, FastAPI, Flask, SQLAlchemy, Supabase, and structured Gemini and Claude API pipelines.',
    ],
    interests: [
      {
        title: 'AI/ML Applications',
        description:
          'Structured LLM extraction, multi-pass document analysis, and demand-forecasting pipelines backed by deterministic guardrails.',
        icon: 'sparkles',
      },
      {
        title: 'Hackathons',
        description:
          'Shipping demo-ready, high-utility prototypes under tight deadlines with attention to UX, auth, and Lighthouse performance.',
        icon: 'trophy',
      },
      {
        title: 'Campus & Gig-Economy Platforms',
        description:
          'Designing practical software for student communities, independent workers, and operational teams.',
        icon: 'layers',
      },
    ],
    quickSnapshot: {
      label: 'AT A GLANCE',
      items: [
        { key: 'Name', value: 'Mika (Bhumika Chakraborty)' },
        { key: 'Degree', value: 'B.Tech CSE (Software Eng.)' },
        { key: 'Institution', value: 'SRM IST, Kattankulathur' },
        { key: 'Base', value: 'Kolkata / Chennai, India' },
      ],
    },
  },

  skills: {
    eyebrow: '02 / TECHNICAL SKILLS',
    title: 'Core stack across frontend, backend, and applied AI.',
    subtitle: 'Organized by layer—built through shipping full-stack apps and automated test suites.',
    groups: [
      {
        id: 'languages',
        title: 'Languages',
        subtitle: 'Strongly typed & scripting foundations',
        items: [
          { name: 'Python' },
          { name: 'JavaScript' },
          { name: 'TypeScript' },
          { name: 'SQL' },
          { name: 'HTML/CSS' },
        ],
      },
      {
        id: 'frameworks',
        title: 'Frameworks & Libraries',
        subtitle: 'UI systems & REST API backends',
        items: [
          { name: 'React' },
          { name: 'Vite' },
          { name: 'Tailwind CSS' },
          { name: 'Django REST Framework' },
          { name: 'FastAPI' },
          { name: 'Flask' },
          { name: 'SQLAlchemy' },
          { name: 'Pydantic' },
        ],
      },
      {
        id: 'tools',
        title: 'Databases & Tools',
        subtitle: 'Storage, auth, testing & deployment',
        items: [
          { name: 'PostgreSQL' },
          { name: 'SQLite' },
          { name: 'Supabase' },
          { name: 'Git' },
          { name: 'GitHub' },
          { name: 'Pytest' },
          { name: 'Vercel' },
          { name: 'Capacitor' },
        ],
      },
      {
        id: 'others',
        title: 'AI & Others',
        subtitle: 'LLM tooling, forecasting & expandable slots',
        items: [
          { name: 'Claude API' },
          { name: 'Gemini API' },
          { name: 'Structured LLM Output' },
          { name: 'Demand Forecasting (statsmodels)' },
          { name: '[Other Skills Placeholder]', isPlaceholder: true },
        ],
      },
    ],
  },

  projects: {
    eyebrow: '03 / SELECTED PROJECTS',
    title: 'Shipped full-stack AI products.',
    subtitle:
      'Every project below is live on Vercel with public source code—hover cards for interactive depth.',
    items: [
      {
        id: 'freelanceshield',
        title: 'FreelanceShield',
        tagline: 'AI Legal Rights Assistant for Freelancers & Gig Workers',
        category: 'Hackathon Project · Web & Android',
        featured: true,
        description:
          'Multi-pass contract analysis platform built with Flask and Claude API featuring risk scoring, a negotiation kit, and a lawyer marketplace.',
        highlights: [
          'Shipped across two platforms: a live Vercel web app with Supabase magic-link authentication and an Android APK built with Capacitor.',
          'Scored 97 Performance, 94 Accessibility, 96 Best Practices, and 100 SEO in a Lighthouse audit of the live site.',
        ],
        techStack: ['Flask', 'Claude API', 'HTML/CSS/JS', 'Supabase', 'Capacitor'],
        liveUrl: 'https://freelance-shield-seven.vercel.app/',
        codeUrl: 'https://github.com/mika-glitch10/FreelanceShield',
        statusNote: 'Lighthouse: 97 / 94 / 96 / 100',
      },
      {
        id: 'medisync-ai',
        title: 'MediSync AI',
        tagline: 'Medicine Supply & Redistribution Platform',
        category: 'Full-Stack AI · Live on Vercel',
        description:
          'Clinical inventory and redistribution system combining Holt-Winters demand forecasting and FEFO expiry-risk scoring across 12 facilities and 18 medicines.',
        highlights: [
          'Transfer optimizer enforces 4 safety constraints (14-day donor floor, arrival before stockout and expiry, storage capacity) with an approval queue and audit log.',
          'Delivered 25+ REST endpoints, 7 database models, 30 pytest tests, and a React + TypeScript dashboard with an AI assistant.',
        ],
        techStack: ['React', 'TypeScript', 'FastAPI', 'SQLAlchemy', 'SQLite', 'statsmodels'],
        liveUrl: 'https://medi-sync-usyt.vercel.app/',
        codeUrl: 'https://github.com/mika-glitch10/MediSync',
        statusNote: '25+ REST Endpoints · 30 Tests',
      },
      {
        id: 'briefready',
        title: 'BriefReady',
        tagline: 'AI Project Brief & Requirement Clarifier',
        category: 'Team Project · Live on Vercel',
        description:
          'AI scoping workspace that turns informal client requests into reviewable plans, classifying decisions into Confirmed, Unclear, or Missing with exact-quote tracing.',
        highlights: [
          'FastAPI backend (3 endpoints) with Gemini structured extraction, rule-based validation, and HMAC-signed snapshots covered by 230+ automated tests.',
          '4-stage React 19 + Tailwind CSS workspace with explainable readiness scoring and Markdown export of the brief and checklist.',
        ],
        techStack: ['React 19', 'Tailwind CSS', 'FastAPI', 'Gemini API', 'Pydantic'],
        liveUrl: 'https://briefready-flax-phi.vercel.app/',
        codeUrl: 'https://github.com/subratyadav-pro/BriefReady',
        statusNote: '230+ Automated Tests',
      },
    ],
  },

  timeline: {
    eyebrow: '04 / EXPERIENCE & EDUCATION',
    title: 'Interactive journey & academic track.',
    subtitle: 'Switch tracks or expand milestones to inspect responsibilities, activities, and academics.',
    entries: [
      {
        id: 'team-envision',
        track: 'experience',
        title: 'Member',
        organization: 'Team Envision (SRMIST)',
        period: 'Present',
        location: 'Kattankulathur',
        highlightBadge: 'Campus Technical Team',
        summary: 'Active member of Team Envision at SRM Institute of Science and Technology.',
        details: [
          '[Placeholder: Add your specific sub-team, role, and engineering contributions in Team Envision]',
        ],
        isPlaceholder: true,
      },
      {
        id: 'hackathon-builder',
        track: 'experience',
        title: 'Hackathon Participant & Builder',
        organization: 'Independent / Team Builds',
        period: 'Ongoing',
        highlightBadge: 'Demo-Ready Builds',
        summary:
          'Participating in hackathons with a focus on shipping end-to-end, demo-ready full-stack AI applications.',
        details: [
          'Built FreelanceShield (Flask, Claude API, Supabase, Capacitor) and co-built BriefReady (React 19, FastAPI, Gemini API).',
        ],
      },
      {
        id: 'interact-club',
        track: 'experience',
        title: 'Volunteer',
        organization: 'Interact Club (Rotary Sponsored)',
        period: '2023 – 2024',
        location: 'Kolkata, West Bengal',
        highlightBadge: 'Leadership & Outreach',
        summary: 'Organized and supported community outreach and sustainability drives.',
        details: [
          'Collaborated with student volunteers on local sustainability initiatives and community programs.',
        ],
      },
      {
        id: 'internship-placeholder',
        track: 'experience',
        title: 'Full-Stack / Web Developer Intern',
        organization: '[Internship Placeholder — Target Role]',
        period: 'Seeking Opportunities',
        highlightBadge: 'Open to Internships',
        summary:
          'Placeholder entry for upcoming software engineering / full-stack development internships.',
        details: [
          '[Placeholder: Add company name, internship duration, and key deliverables once completed]',
        ],
        isPlaceholder: true,
      },
      {
        id: 'srmist-btech',
        track: 'education',
        title: 'B.Tech CSE (Software Engineering)',
        organization: 'SRM Institute of Science and Technology, KTR',
        period: 'Expected May 2029',
        location: 'Kattankulathur, Tamil Nadu',
        highlightBadge: 'CGPA 9.56',
        summary:
          'Pursuing Bachelor of Technology in Computer Science Engineering with Specialization in Software Engineering.',
        details: [
          'Current Academic Standing: 9.56 CGPA (Second Year).',
          'Focus areas: full-stack web engineering, databases, and applied AI systems.',
        ],
      },
      {
        id: 'bdmi-xii',
        track: 'education',
        title: 'Class XII, Science',
        organization: 'B D M International, Kolkata',
        period: 'May 2024',
        location: 'Kolkata, West Bengal',
        highlightBadge: '87.6%',
        summary: 'Completed Higher Secondary education in the Science stream.',
        details: ['Aggregate Score: 87.6%.'],
      },
    ],
  },

  achievements: {
    eyebrow: '05 / ACHIEVEMENTS & CERTIFICATIONS',
    title: 'Verified milestones & open credential slots.',
    subtitle:
      'Only verified benchmarks are listed below; clear placeholders mark slots for upcoming awards and certifications.',
    items: [
      {
        id: 'lighthouse-benchmark',
        kind: 'Benchmark',
        title: '97 / 94 / 96 / 100 Lighthouse Audit',
        issuer: 'FreelanceShield Live Deployment',
        date: 'Vercel Production',
        description:
          'Achieved 97 Performance, 94 Accessibility, 96 Best Practices, and 100 SEO on the deployed FreelanceShield web app.',
      },
      {
        id: 'hackathon-award-placeholder',
        kind: 'Hackathon',
        title: '[Hackathon Award / Finalist Placeholder]',
        issuer: '[Event / Organizer Name]',
        date: '[Month Year]',
        description:
          '[Placeholder: Add official hackathon rank, prize track, or recognition once awarded.]',
        isPlaceholder: true,
      },
      {
        id: 'certification-placeholder',
        kind: 'Certification',
        title: '[Technical Certification Placeholder]',
        issuer: '[Provider — e.g., AWS / Google / Meta / DeepLearning.AI]',
        date: '[Month Year]',
        description:
          '[Placeholder: Add verified credential title, issuing body, and credential URL.]',
        isPlaceholder: true,
      },
    ],
  },

  contact: {
    eyebrow: '06 / CONTACT',
    title: 'Let’s build something useful.',
    subtitle:
      'Open to Full-Stack / Web Developer internships, hackathon collaborations, and campus tech builds.',
    email: 'bhumikac107@gmail.com',
    location: 'Kolkata / Kattankulathur, India',
    availability: 'Available for Summer / Remote Internships',
    // Paste a Formspree or Web3Forms endpoint here when ready (e.g. "https://formspree.io/f/xxxxxxx").
    // Leave empty to use the built-in mailto fallback seamlessly.
    formEndpoint: '',
  },
};
