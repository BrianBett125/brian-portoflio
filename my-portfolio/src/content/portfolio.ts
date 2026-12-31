export type SkillGroup = {
  title: string;
  tools: readonly string[];
};

export const skillGroups = [
  { title: "Languages", tools: ["Python", "Java", "JavaScript", "TypeScript", "C"] },
  { title: "Backend", tools: ["Django", "Spring Boot", "REST APIs"] },
  { title: "Frontend", tools: ["React", "Next.js", "HTML", "CSS"] },
  { title: "Data & storage", tools: ["PostgreSQL", "MySQL", "Redis", "Supabase"] },
  { title: "Infrastructure & delivery", tools: ["Docker", "Linux", "CI/CD", "GitHub Actions"] },
  { title: "Engineering practice", tools: ["Automated testing", "Technical documentation"] },
] as const satisfies readonly SkillGroup[];
