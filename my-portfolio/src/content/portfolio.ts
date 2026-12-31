export type SkillGroup = {
  title: string;
  tools: readonly string[];
};

export const skillGroups = [
  { title: "Languages", tools: ["Python", "Java", "JavaScript", "TypeScript", "C", "SQL"] },
  { title: "Backend", tools: ["Django", "Spring Boot", "Flask", "REST APIs", "Authentication"] },
  { title: "Frontend", tools: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Databases", tools: ["PostgreSQL", "MySQL", "SQLite", "Supabase"] },
  { title: "Cloud & DevOps", tools: ["Docker", "CI/CD", "AWS", "Linux", "Shell", "Vercel", "WireGuard"] },
  { title: "Integrations & networks", tools: ["FreeRADIUS", "M-Pesa", "Africa's Talking", "MikroTik", "Google"] },
  { title: "Tools & practices", tools: ["Git", "GitHub", "Postman", "Agile/Kanban", "SDLC", "UAT", "Documentation", "AI-assisted development"] },
] as const satisfies readonly SkillGroup[];
