export type Project = {
  slug: string;
  title: string;
  description: string;
  editorialTakeaway?: string;
  problem: string;
  myRole?: string;
  keyDecisions?: string[];
  techStack: string[];
  whyThisStack: {
    tech: string;
    reason: string;
  }[];
  solution: string;
  impact: string;
  architecture: string[];
  category: string;
  accent: string;
  githubLink?: string;
  liveDemoLink?: string;
};

export const projects: Project[] = [
  {
    slug: "maarifa",
    title: "Maarifa",
    description: "AI-powered learning platform with structured journals, personalized learning paths, rich-text notes, full-text search, progress analytics, and spaced repetition",
    editorialTakeaway:
      "The architecture treats recall as a product feature, not a side effect.",
    problem: "Learners need a structured place for notes, personalized paths, search, progress review, and repeated practice.",
    myRole: "[TODO: Describe your verified contribution and ownership.]",
    keyDecisions: ["[TODO: Add a real architecture or product decision.]"],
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
      "Maarifa combines structured journals, personalized learning paths, rich-text notes, full-text search, progress analytics, and spaced repetition, with a REST API, OAuth, and multi-factor sign-in.",
    impact:
      "The CI pipeline enforces a 95% test-coverage floor across the learning platform.",
    architecture: [
      "Structured learning journals and personalized paths.",
      "Rich-text notes, full-text search, progress analytics, and spaced repetition.",
      "REST API with OAuth and multi-factor sign-in.",
      "Redis and Celery in the application stack.",
      "Docker and GitHub Actions CI with a 95% test-coverage floor.",
    ],
    category: "Learning system",
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
    githubLink: "https://github.com/BrianBett125/Maarifa",
    liveDemoLink: "https://maarifa-virid.vercel.app",
  },
  {
    slug: "skillup",
    title: "SkillUp",
    description: "ALX team capstone course marketplace where learners browse, enroll, complete assignments, and track progress",
    editorialTakeaway:
      "Progress only compounds when the learning model is durable enough to guide the next step.",
    problem: "Learners need a course marketplace that connects discovery, enrollment, assignments, and progress tracking.",
    myRole: "[TODO: Describe your verified contribution and ownership.]",
    keyDecisions: ["[TODO: Add a real architecture or product decision.]"],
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
    category: "Developer platform",
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
    githubLink: "https://github.com/BrianBett125/skillup",
    liveDemoLink: "https://skillup-zeta.vercel.app",
  },
  {
    slug: "nail-it",
    title: "Nail It",
    description: "ALX foundations team stock-taking app for construction materials by site, quantity, unit, and date",
    editorialTakeaway:
      "Operational software has to stay legible in the middle of a noisy workflow.",
    problem: "Construction teams need to record material quantities, units, and dates by site and spot low stock.",
    myRole: "[TODO: Describe your verified contribution and ownership.]",
    keyDecisions: ["[TODO: Add a real architecture or product decision.]"],
    techStack: ["JavaScript", "HTML", "CSS", "Firebase"],
    whyThisStack: [
      {
        tech: "HTML",
        reason: "Keeps the inventory workflow accessible in a browser without forcing a heavier application layer.",
      },
      {
        tech: "CSS",
        reason: "Supports a focused operational interface where scanning and clarity matter more than decorative complexity.",
      },
      {
        tech: "JavaScript",
        reason: "Handles client-side inventory interactions close to the user workflow.",
      },
      {
        tech: "Firebase",
        reason: "Firebase is part of the construction stock-taking app stack.",
      },
    ],
    solution:
      "Nail It records construction materials per site with quantities, units, and dates, and provides role-based access, low-stock alerts, and CSV reports.",
    impact:
      "The team project brings site stock records, low-stock alerts, and CSV reports into one workflow.",
    architecture: [
      "JavaScript, HTML, and CSS application with Firebase.",
      "Material records include site, quantity, unit, and date.",
      "Role-based access, low-stock alerts, and CSV reports.",
    ],
    category: "Operations tool",
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
    githubLink: "https://github.com/BrianBett125/Nail_It",
    liveDemoLink: "https://nail-it-iota.vercel.app",
  },
  {
    slug: "polling-app",
    title: "Polling App",
    description: "Poll creation and sharing by link or QR code, protected by signed voting and database policies",
    editorialTakeaway:
      "Real-time feedback only matters when the state model stays clean under pressure.",
    problem: "Collecting feedback is often slower than the moment when the feedback is most useful.",
    myRole: "[TODO: Describe your verified contribution and ownership.]",
    keyDecisions: ["[TODO: Add a real architecture or product decision.]"],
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
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
    githubLink: "https://github.com/BrianBett125/Polling-App",
    liveDemoLink: "https://polling-app-green.vercel.app",
  },
  {
    slug: "java-from-scratch",
    title: "Java From Scratch",
    description:
      "A progressive Java learning repository covering fundamentals, object-oriented programming, and practical coding exercises",
    editorialTakeaway:
      "Strong backend work starts with language fundamentals that make larger systems easier to reason about.",
    problem:
      "Java knowledge becomes fragile when fundamentals, object-oriented design, and practice exercises are learned in disconnected fragments.",
    techStack: ["Java"],
    whyThisStack: [
      {
        tech: "Java",
        reason:
          "Provides a strongly typed foundation for object-oriented programming, backend development, and Spring Boot application work.",
      },
    ],
    solution:
      "Java From Scratch organizes Java fundamentals, object-oriented programming, and practical exercises into a progressive learning repository.",
    impact:
      "Makes Java development practice visible and reviewable while building the foundation for production-oriented backend systems.",
    architecture: [
      "Progressive Java exercises organized around fundamentals and object-oriented programming.",
      "Repository-first structure for reviewing examples, practicing syntax, and strengthening backend language fluency.",
      "Practical coding exercises that support continued Spring Boot and API development growth.",
    ],
    category: "Learning system",
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
    githubLink: "https://github.com/BrianBett125/java-from-scratch",
  },
  {
    slug: "simple-shell",
    title: "Simple Shell",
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
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
    githubLink: "https://github.com/BrianBett125/simple_shell",
  },
  {
    slug: "developer-portfolio",
    title: "Developer Portfolio",
    description: "Personal site with project case studies, an MDX blog, analytics, theme switching, and a contact form",
    problem: "Project work, technical writing, and contact details need a shared home on the web.",
    myRole: "Personal portfolio project.",
    keyDecisions: [
      "Include project case studies and an MDX blog.",
      "Add analytics, theme switching, and a contact form.",
    ],
    techStack: ["Next.js 15", "React 19", "TypeScript"],
    whyThisStack: [
      { tech: "Next.js 15", reason: "Next.js 15 runs the portfolio site." },
      { tech: "React 19", reason: "React 19 provides the portfolio interface." },
      { tech: "TypeScript", reason: "TypeScript is used for the portfolio application." },
    ],
    solution: "Built a personal site with project case studies, MDX writing, analytics, theme switching, and a contact form.",
    impact: "The portfolio brings project work, writing, analytics, and contact into one site.",
    architecture: [
      "Next.js 15 and React 19 site written in TypeScript.",
      "Project case studies and MDX blog content.",
      "Analytics, theme switching, and contact form.",
    ],
    category: "Portfolio",
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
    githubLink: "https://github.com/BrianBett125/brian-portoflio",
    liveDemoLink: "https://brian-portoflio.vercel.app",
  },
  {
    slug: "internet-billing-system",
    title: "Internet Billing System",
    description: "Private client work involving a billing workflow and MikroTik integration",
    problem: "[TODO: Describe the client-approved problem statement without disclosing confidential details.]",
    myRole: "[TODO: Describe your verified contribution and ownership.]",
    keyDecisions: ["[TODO: Add client-approved technical decisions.]"],
    techStack: ["[TODO: Add confirmed technologies]"],
    whyThisStack: [{ tech: "[TODO: Confirmed technology]", reason: "[TODO: Add client-approved rationale.]" }],
    solution: "[TODO: Describe the delivered or ongoing work at a client-approved level.]",
    impact: "[TODO: Add a verifiable outcome approved for public sharing.]",
    architecture: ["[TODO: Add a sanitized architecture summary; omit confidential details.]"],
    category: "Private client work",
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
  },
  {
    slug: "python-projects",
    title: "Python Projects",
    description: "Packages repeatable operational work into dependable automation tools",
    editorialTakeaway:
      "Automation is mostly a packaging problem: repeatable inputs, predictable runtime, and trustworthy output.",
    problem: "Repeated operational tasks cost time and attention when they are handled manually.",
    myRole: "[TODO: Describe your verified contribution and ownership.]",
    keyDecisions: ["[TODO: Add a real architecture or product decision.]"],
    techStack: ["Python", "Docker"],
    whyThisStack: [
      {
        tech: "Python",
        reason: "Strong fit for automation scripts where readability, standard libraries, and quick iteration matter.",
      },
      {
        tech: "Docker",
        reason: "Makes repeated automation more dependable by reducing environment drift.",
      },
    ],
    solution:
      "Python Projects groups practical automation work into a focused collection of scripts and tools built around real operational problems.",
    impact:
      "Captures reusable automation patterns that reduce manual effort across practical workflows.",
    architecture: [
      "Python scripts and tools for task automation.",
      "Docker-based packaging where repeatable runtime environments are useful.",
      "Collection structure centered on practical operational problems.",
    ],
    category: "Automation",
    accent: "from-accent-primary via-accent-secondary to-accent-tertiary",
    githubLink: "https://github.com/BrianBett125/python-projects",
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
  return ![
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

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
