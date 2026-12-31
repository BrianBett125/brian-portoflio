import Image from "next/image";

const iconPaths: Record<string, string> = {
  Python: "python",
  Django: "django",
  PostgreSQL: "postgresql",
  Redis: "redis",
  Docker: "docker",
  "GitHub Actions": "githubactions",
  Google: "google",
  "Next.js": "nextdotjs",
  "Next.js 15": "nextdotjs",
  React: "react",
  "React 19": "react",
  TypeScript: "typescript",
  Supabase: "supabase",
  JavaScript: "javascript",
  HTML: "html5",
  CSS: "css",
  Firebase: "firebase",
  C: "c",
  Vite: "vite",
  "Node.js": "nodedotjs",
  Express: "express",
  Sequelize: "sequelize",
  "Tailwind CSS": "tailwindcss",
};

export default function TechnologyBadge({ name }: { name: string }) {
  const icon = iconPaths[name];
  return (
    <span className="ui-chip technology-badge">
      {icon && <Image src={`/logos/technologies/${icon}.svg`} alt="" width={15} height={15} aria-hidden="true" />}
      {name}
    </span>
  );
}
