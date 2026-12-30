export type Project = {
  slug: string;
  title: string;
  visibility?: "public" | "simulation";
  homeOrder?: number;
  homeYear?: string;
  description: string;
  problem: string;
  myRole?: string;
  keyDecisions?: string[];
  engineeringDecision?: string;
  techStack: string[];
  whyThisStack: {
    tech: string;
    reason: string;
  }[];
  solution: string;
  impact: string;
  architecture: string[];
  category: string;
  githubLink?: string;
  liveDemoLink?: string;
  screenshots?: {
    desktop: string;
    mobile: string;
    alt: string;
  };
};

export const projects: Project[] = [
  {
    slug: "maarifa",
    title: "Maarifa",
    homeOrder: 2,
    homeYear: "2025 – present",
    description: "An AI-powered learning platform with structured journals, personalized paths, rich-text notes, full-text search, progress analytics, spaced repetition, and support for Google and GitHub sign-in.",
    problem: "Learners need a structured place for notes, personalized paths, search, progress review, and repeated practice.",
    keyDecisions: ["Support Google and GitHub OAuth sign-in with multi-factor authentication.", "Keep a 95% test-coverage floor in CI."],
    engineeringDecision: "Support Google and GitHub OAuth sign-in with multi-factor authentication.",
    techStack: ["Python", "Django", "PostgreSQL", "Redis", "Celery", "Docker", "GitHub Actions"],
    whyThisStack: [
      {
        tech: "Django",
        reason: "Django supports the platform's learning workflows and REST API.",
      },
      {
        tech: "PostgreSQL",
        reason: "The learning platform uses PostgreSQL for its structured journals, notes, and progress data.",
      },
      {
        tech: "Redis and Celery",
        reason: "Redis and Celery are part of the platform stack.",
      },
      {
        tech: "Docker and GitHub Actions",
        reason: "Docker and GitHub Actions support containerization and CI, including a 95% test-coverage floor.",
      },
    ],
    solution:
      "Maarifa combines structured journals, personalized learning paths, rich-text notes, full-text search, progress analytics, and spaced repetition, with support for Google and GitHub OAuth sign-in and multi-factor authentication.",
    impact:
      "The CI pipeline enforces a 95% test-coverage floor across the learning platform.",
    architecture: [
      "Structured learning journals and personalized paths.",
      "Rich-text notes, full-text search, progress analytics, and spaced repetition.",
      "Optional Google and GitHub OAuth sign-in with verified-email linking and multi-factor authentication.",
      "Redis and Celery in the application stack.",
      "Docker and GitHub Actions CI with a 95% test-coverage floor.",
    ],
    category: "Learning system",
    githubLink: "https://github.com/BrianBett125/Maarifa",
    liveDemoLink: "https://maarifa-virid.vercel.app",
    screenshots: {
      desktop: "/screenshots/maarifa-desktop.webp",
      mobile: "/screenshots/maarifa-mobile.webp",
      alt: "Maarifa landing page with a learning-space preview and sign-in options.",
    },
  },
  {
    slug: "skillup",
    title: "SkillUp",
    homeOrder: 3,
    homeYear: "2024",
    description: "An ALX team capstone course marketplace where learners browse, enroll, complete assignments, and track their progress.",
    problem: "Learners need a course marketplace that connects discovery, enrollment, assignments, and progress tracking.",
    keyDecisions: ["Keep discovery, enrollment, assignments, and progress in one course marketplace."],
    engineeringDecision: "Keep discovery, enrollment, assignments, and progress in one course marketplace.",
    techStack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    whyThisStack: [
      {
        tech: "Next.js and TypeScript",
        reason: "The course marketplace uses Next.js and TypeScript.",
      },
      {
        tech: "PostgreSQL",
        reason: "PostgreSQL is part of the course marketplace stack.",
      },
      {
        tech: "Tailwind CSS",
        reason: "Tailwind CSS is part of the course marketplace stack.",
      },
    ],
    solution:
      "SkillUp is a course marketplace where learners browse and enroll in courses, complete assignments, and track progress.",
    impact:
      "The team capstone connects course discovery, assignments, and learner progress in one marketplace.",
    architecture: [
      "Next.js and TypeScript application.",
      "PostgreSQL data storage.",
      "Tailwind CSS styling.",
      "Course browsing, enrollment, assignments, and progress tracking.",
    ],
    category: "Course marketplace",
    githubLink: "https://github.com/BrianBett125/skillup",
    liveDemoLink: "https://skillup-zeta.vercel.app",
    screenshots: {
      desktop: "/screenshots/skillup-desktop.webp",
      mobile: "/screenshots/skillup-mobile.webp",
      alt: "SkillUp football training homepage with its training program and sample player progress preview.",
    },
  },
  {
    slug: "nail-it",
    title: "Nail It",
    homeOrder: 4,
    homeYear: "2024",
    description: "An ALX foundations team project for recording construction-site materials by quantity, unit, and date, with role access, low-stock alerts, CSV reports, and a share sheet for WhatsApp or email.",
    problem: "Construction teams need to record material quantities, units, and dates by site and spot low stock.",
    keyDecisions: ["Record materials by site, quantity, unit, and date, then surface low-stock alerts."],
    engineeringDecision: "Record materials by site, quantity, unit, and date, then surface low-stock alerts.",
    techStack: ["JavaScript", "HTML", "CSS", "Firebase"],
    whyThisStack: [
      {
        tech: "HTML",
        reason: "HTML is one of the technologies used for the construction stock-taking app.",
      },
      {
        tech: "CSS",
        reason: "CSS is one of the technologies used for the construction stock-taking app.",
      },
      {
        tech: "JavaScript",
        reason: "JavaScript is one of the technologies used for the construction stock-taking app.",
      },
      {
        tech: "Firebase",
        reason: "Firebase is part of the construction stock-taking app stack.",
      },
    ],
    solution:
      "Nail It records construction materials per site with quantities, units, and dates, and provides role-based access, low-stock alerts, and CSV reports, with stock-summary sharing through the device share sheet or desktop clipboard.",
    impact:
      "The team project brings site stock records, low-stock alerts, and CSV reports into one workflow.",
    architecture: [
      "JavaScript, HTML, and CSS application with Firebase.",
      "Material records include site, quantity, unit, and date.",
      "Role-based access, low-stock alerts, and CSV reports.",
      "Stock summaries use the Web Share API on supported devices, where WhatsApp or email can be selected as a share target; desktop falls back to copying the summary.",
    ],
    category: "Operations tool",
    githubLink: "https://github.com/BrianBett125/Nail_It",
    liveDemoLink: "https://nail-it-iota.vercel.app",
    screenshots: {
      desktop: "/screenshots/nail-it-desktop.webp",
      mobile: "/screenshots/nail-it-mobile.webp",
      alt: "Nail It public homepage for construction-site material management.",
    },
  },
  {
    slug: "polling-app",
    title: "Polling App",
    homeOrder: 1,
    homeYear: "2025",
    description: "Create polls and share them by link or QR code. HMAC-signed voter cookies and Row Level Security protect voting, with tests against real Postgres.",
    problem: "Collecting feedback is often slower than the moment when the feedback is most useful.",
    keyDecisions: ["Use HMAC-signed voter cookies and Supabase Row Level Security to protect votes."],
    engineeringDecision: "Use HMAC-signed voter cookies and Supabase Row Level Security to protect votes.",
    techStack: ["Next.js 15", "React 19", "TypeScript", "Supabase"],
    whyThisStack: [
      {
        tech: "Next.js 15 and React 19",
        reason: "Next.js 15 and React 19 power the polling application.",
      },
      {
        tech: "TypeScript",
        reason: "TypeScript is used for the polling application's code.",
      },
      {
        tech: "Supabase",
        reason: "Supabase is part of the polling application's stack.",
      },
    ],
    solution:
      "Polls can be created and shared by link or QR code. HMAC-signed voter cookies and Row Level Security protect voting, and the app is tested against a real Postgres database.",
    impact:
      "Voting is protected at the cookie and database-policy layers and covered by tests against real Postgres.",
    architecture: [
      "Next.js 15 and React 19 application with TypeScript.",
      "Poll links and QR codes support sharing.",
      "HMAC-signed voter cookies and Supabase Row Level Security protect votes.",
      "Tests run against a real Postgres database.",
    ],
    category: "Real-time platform",
    githubLink: "https://github.com/BrianBett125/Polling-App",
    liveDemoLink: "https://polling-app-green.vercel.app",
    screenshots: {
      desktop: "/screenshots/polling-app-desktop.webp",
      mobile: "/screenshots/polling-app-mobile.webp",
      alt: "Polling App homepage with a sample team-offsite poll and QR sharing card.",
    },
  },
  {
    slug: "simple-shell",
    title: "Simple Shell",
    homeOrder: 6,
    description: "ALX team project: a UNIX command-line shell written in C, supporting command execution and built-in commands",
    problem: "A UNIX-like command line needs a shell that can run commands and provide built-in operations.",
    myRole: "Contributed to an ALX team project.",
    keyDecisions: ["Implement the shell in C.", "Support command execution and built-in commands."],
    techStack: ["C"],
    whyThisStack: [{ tech: "C", reason: "The ALX team project is a UNIX command-line shell written in C." }],
    solution: "Implemented a UNIX command-line shell in C with command execution and built-in commands.",
    impact: "The team project provides a working shell for command execution and built-in operations.",
    architecture: ["C command-line shell.", "Command execution support.", "Built-in command support."],
    category: "Systems programming",
    githubLink: "https://github.com/BrianBett125/simple_shell",
    screenshots: {
      desktop: "/screenshots/simple-shell-desktop.webp",
      mobile: "/screenshots/simple-shell-mobile.webp",
      alt: "Typographic project panel for Simple Shell, a C-based UNIX command-line project.",
    },
  },
  {
    slug: "developer-portfolio",
    title: "Developer Portfolio",
    homeOrder: 5,
    description: "Personal site with project case studies, an MDX blog, analytics, and a contact form",
    problem: "Project work, technical writing, and contact details need a shared home on the web.",
    myRole: "Personal portfolio project.",
    keyDecisions: [
      "Include project case studies and an MDX blog.",
      "Add analytics and a contact form.",
    ],
    techStack: ["Next.js 15", "React 19", "TypeScript"],
    whyThisStack: [
      { tech: "Next.js 15", reason: "Next.js 15 runs the portfolio site." },
      { tech: "React 19", reason: "React 19 provides the portfolio interface." },
      { tech: "TypeScript", reason: "TypeScript is used for the portfolio application." },
    ],
    solution: "Built a personal site with project case studies, MDX writing, analytics, and a contact form.",
    impact: "The portfolio brings project work, writing, analytics, and contact into one site.",
    architecture: [
      "Next.js 15 and React 19 site written in TypeScript.",
      "Project case studies and MDX blog content.",
      "Analytics and contact form.",
    ],
    category: "Portfolio",
    githubLink: "https://github.com/BrianBett125/brian-portoflio",
    liveDemoLink: "https://brian-portoflio.vercel.app",
    screenshots: {
      desktop: "/screenshots/developer-portfolio-desktop.webp",
      mobile: "/screenshots/developer-portfolio-mobile.webp",
      alt: "Brian Bett's live software-engineering portfolio homepage.",
    },
  },
  {
    slug: "internet-billing-simulation",
    title: "Internet billing system",
    visibility: "simulation",
    homeOrder: 0,
    description: "Simulation of a generic hotspot purchase and access flow.",
    problem: "Show the shape of a payment-to-access workflow without representing a client system.",
    keyDecisions: ["A duplicate payment callback is a no-op.", "A payment timeout grants no access."],
    engineeringDecision: "Grant access only after confirmed payment; treat duplicate callbacks as no-ops.",
    techStack: [],
    whyThisStack: [],
    solution: "A generic diagram moves from subscriber and payment through billing and network access.",
    impact: "The simulation demonstrates successful, duplicate-callback, and timeout outcomes.",
    architecture: ["Simulation: Subscriber → M-Pesa STK push → Payment callback → Billing service → FreeRADIUS → MikroTik → Online."],
    category: "Simulation",
  },
];

const TODO_MARKER = "[TODO:";

function hasUnverifiedValue(value: string | string[] | undefined): boolean {
  if (typeof value === "string") return value.includes(TODO_MARKER);
  return value?.some((item) => item.includes(TODO_MARKER)) ?? false;
}

/**
 * Keeps unfinished or confidential case studies out of public discovery until
 * their descriptions, technology choices, and outcomes are verified.
 */
export function isPublishedProject(project: Project): boolean {
  return project.visibility !== "simulation" && ![
    project.problem,
    project.solution,
    project.impact,
    ...project.techStack,
    ...project.architecture,
    ...project.whyThisStack.flatMap((choice) => [choice.tech, choice.reason]),
  ].some((value) => hasUnverifiedValue(value));
}

export async function getProjects(): Promise<Project[]> {
  return projects.filter(isPublishedProject);
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((project) => project.homeOrder !== undefined && isPublishedProject(project))
    .sort((a, b) => (a.homeOrder ?? Number.MAX_SAFE_INTEGER) - (b.homeOrder ?? Number.MAX_SAFE_INTEGER));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug && isPublishedProject(project));
}
