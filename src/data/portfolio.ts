export type Experience = {
  company: string;
  role: string;
  date: string;
  start: string;
  end: string | null;
  coop?: boolean;
  location: string;
  tech: string[];
  bullets: string[];
  color: string;
};

export type Project = {
  name: string;
  tech: string[];
  description?: string;
  bullets?: string[];
  link: string;
  isRepo?: boolean;
  award?: string;
  awardColor?: 'green' | 'amber';
  date?: string;
};

export const personal = {
  name: 'Sebi Unipan',
  role: 'Senior Software Engineer',
  tagline: 'Software engineer. Problem solver. Builder.',
  location: 'Vancouver, British Columbia',
  email: 'sunipan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sebi-unipan/',
  github: 'https://github.com/sunipan',
  website: 'sebiunipan.com',
  resumeUrl: 'https://store.sebiunipan.com/Sebi%20Unipan%20-%20Resume.pdf',
  education: {
    school: 'University of British Columbia',
    degree: 'Bachelor of Science in Computer Science',
    gpa: '4.0/4.33',
    graduated: '2023',
    award: 'Deputy Vice Chancellor Scholarship (2020–2023)',
    awardDetail: 'Awarded for maintaining 80%+ academic average',
  },
};

export const experiences: [Experience, Experience, Experience, Experience, Experience] = [
  {
    company: 'Point',
    role: 'Senior Software Engineer',
    date: 'August 2026 – Present',
    start: '2026-08',
    end: null,
    location: 'Remote',
    tech: ['Ruby on Rails', 'PostgreSQL', 'Snowflake', 'Salesforce'],
    bullets: [
      "Led Point's Salesforce broker integration **end to end**, automating rejection and offer-hold workflows that ops called a “game changer”; live in production **within 100 days of joining**",
      'Root-caused **14 production failures** blocking loans and closings, from invisible characters crashing documents to data lost in Salesforce outages, then recovered the affected records using Snowflake',
      'Designed a model-agnostic **document-extraction schema across 4 repos** so AI providers swap by config, and benchmarked LLMs against specialized decision models for AI agent workflows',
      'Led the overhaul of **every homeowner email** (28 tickets) while still onboarding, shipping compliance-approved copy across the full customer journey',
      'Merged **47 PRs across 7 repos** and reviewed **55 more** in the first 4 months; built AI-powered QA tooling adopted by the team',
    ],
    color: '#a78bfa',
  },
  {
    company: 'Rave',
    role: 'Software Engineer',
    date: 'May 2023 – August 2026',
    start: '2023-05',
    end: '2026-08',
    location: 'Remote',
    tech: ['Kotlin', 'Java', 'Android', 'REST APIs'],
    bullets: [
      "Architected and shipped Rave's Android Friends Page as **1 of 2 Android engineers**, establishing implementation patterns adopted by iOS/Desktop teams and contributing to **100K+ MAU growth** on an **800K DAU** platform",
      'Diagnosed critical memory leaks in third-party SDK integrations and coordinated fixes with external teams, helping maintain **97%+ crash-free rate**',
      'Led partner communication and Android ad/monetization integrations, driving **20% revenue growth**',
      "Spearheaded Iris, Rave's first reusable liveness-based age-verification SDK, combining CameraX and ML Kit face detection to replace bypassable date-of-birth checks",
    ],
    color: '#f9f9f9',
  },
  {
    company: 'Minga',
    role: 'Full-Stack Engineer',
    date: 'May – August 2022',
    start: '2022-05',
    end: '2022-08',
    coop: true,
    location: 'Kelowna, BC',
    tech: ['Angular', 'TypeScript', 'gRPC', 'Protobuf', 'RxJS'],
    bullets: [
      'Implemented hall pass and behavioral points features with complex time-based logic and state management using Protobuf/gRPC, **serving 20K+ students and teachers across 50+ schools daily**',
      'Identified and resolved **10+ UI bugs** through QA collaboration, including screen scaling issues and unresponsive controls, improving cross-device compatibility',
    ],
    color: '#5b8def',
  },
  {
    company: 'Atomic47 Labs',
    role: 'Full-Stack Engineer',
    date: 'September 2021 – April 2022',
    start: '2021-09',
    end: '2022-04',
    coop: true,
    location: 'Kelowna, BC',
    tech: ['React Native', 'Node.js', 'NestJS', 'MongoDB', 'Azure'],
    bullets: [
      'Optimized backend performance by refactoring to MongoDB aggregation pipelines and consolidating scattered calls, **improving query speed by 80% and reducing total requests by 40%**',
      'Replaced the **majority of Redux** with React Query, reducing state management complexity by **50%**',
      'Diagnosed and fixed critical authentication bug in Auth0 token refresh flow; granted production access to debug, resolving login failures affecting **all users**',
      'Built core Village App features: **real-time WebSocket chat**, geospatial friend discovery (1-150km), and 17-category marketplace, powering social discovery and local commerce',
    ],
    color: '#1cb0ac',
  },
  {
    company: 'Jusaves',
    role: 'Full-Stack Engineer',
    date: 'May – August 2021',
    start: '2021-05',
    end: '2021-08',
    coop: true,
    location: 'Richmond, BC',
    tech: ['Laravel', 'PHP', 'Python', 'MySQL', 'scikit-learn'],
    bullets: [
      'Built a Python recommendation engine using cosine nearest-neighbor search over a location-filtered product catalog, seeding results from cart/click signals and scaling to **2M products**',
      'Implemented **multi-role authentication with dynamic role switching** between buyer, seller, and distributor, allowing users to operate across all marketplace sides',
    ],
    color: '#f8935b',
  },
];

export const projects: [Project] = [
  {
    name: 'Riftr.io',
    tech: ['Next.js', 'TypeScript', 'Drizzle', 'PostgreSQL', 'Cloudflare R2', 'Clerk'],
    bullets: [
      'Built and deployed an end-to-end encrypted file-sharing app with expiring links and direct browser-to-R2 uploads up to **500MB**; client-side AES-256-GCM with per-file DEKs **keeps raw files and keys off the server**',
      'Designed secure upload infrastructure with hashed upload-session tokens, multipart upload validation, Redis-backed rate limits, and scheduled cleanup of expired files',
    ],
    link: 'https://riftr.io',
    award: 'Live',
    awardColor: 'amber',
    date: '2025 – Present',
  },
];

export const skills = {
  languages: ['Python', 'Java', 'SQL', 'TypeScript', 'JavaScript', 'Ruby', 'Kotlin', 'PHP', 'HTML/CSS'],
  backendData: [
    'Ruby on Rails',
    'Node.js',
    'NestJS',
    'REST APIs',
    'gRPC/Protobuf',
    'Webhooks',
    'PostgreSQL',
    'Snowflake',
    'MongoDB',
    'MySQL',
    'Redis',
    'Prisma',
  ],
  frontendMobile: ['React', 'Next.js', 'React Native', 'Angular', 'Android', 'Tailwind', 'React Query'],
  cloudEngineering: [
    'Git',
    'Docker',
    'GitHub Actions',
    'AWS S3/CloudFront',
    'Azure',
    'Cloudflare R2',
    'Vercel',
    'Salesforce Integration',
    'CI/CD',
    'Code Review',
    'AI-assisted development',
  ],
};
