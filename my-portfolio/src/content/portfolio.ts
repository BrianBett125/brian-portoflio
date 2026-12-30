export type SkillGroup = {
  title: string;
  tools: readonly string[];
};

export type Capability = {
  number: string;
  title: string;
  description: string;
  tags: readonly string[];
};

export const skillGroups = [
  { title: "Languages", tools: ["Python", "Java", "JavaScript", "TypeScript", "C", "SQL"] },
  { title: "Backend", tools: ["Django", "Spring Boot", "Flask", "REST APIs", "Authentication", "M-Pesa", "RADIUS"] },
  { title: "Frontend", tools: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Databases", tools: ["PostgreSQL", "MySQL", "SQLite", "Supabase"] },
  { title: "Cloud & DevOps", tools: ["Docker", "CI/CD", "AWS", "Linux", "Shell", "Vercel", "WireGuard"] },
  { title: "Tools & practices", tools: ["Git", "GitHub", "Postman", "Agile/Kanban", "SDLC", "UAT", "Documentation", "AI-assisted development"] },
] as const satisfies readonly SkillGroup[];

export const capabilities = [
  {
    number: "01",
    title: "Backend platforms",
    description: "Design and build APIs, services, data models, and authentication for dependable web and mobile products.",
    tags: ["Java", "Spring Boot", "Python", "Django"],
  },
  {
    number: "02",
    title: "Billing & integrations",
    description: "Connect billing workflows to payments, network authentication, devices, and the operational data teams rely on.",
    tags: ["M-Pesa", "FreeRADIUS", "MikroTik", "WireGuard"],
  },
  {
    number: "03",
    title: "Business applications",
    description: "Improve HR, payroll, employee lifecycle, attendance, recruitment, and other business-critical workflows.",
    tags: ["HR", "Payroll", "PostgreSQL", "MySQL"],
  },
  {
    number: "04",
    title: "Quality & delivery",
    description: "Make software easier to ship and support through UAT, testing, CI/CD, technical documentation, and handover.",
    tags: ["UAT", "Docker", "CI/CD", "API docs"],
  },
] as const satisfies readonly Capability[];

export const languages = ["English · Fluent", "Swahili · Fluent"] as const;
