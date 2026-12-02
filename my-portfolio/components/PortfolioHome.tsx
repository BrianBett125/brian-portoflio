import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  EnvelopeIcon,
  MapPinIcon,
  PhoneIcon,
} from "@heroicons/react/24/outline";
import { profile } from "@/src/content/profile";
import type { Post } from "@/lib/posts";

const skillGroups = [
  { title: "Languages", tools: ["Python", "Java", "JavaScript", "TypeScript", "C", "SQL"] },
  { title: "Backend", tools: ["Django", "Spring Boot", "Flask", "REST APIs", "Authentication", "M-Pesa", "RADIUS"] },
  { title: "Frontend", tools: ["React", "Next.js", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Databases", tools: ["PostgreSQL", "MySQL", "SQLite", "Supabase"] },
  { title: "Cloud & DevOps", tools: ["Docker", "CI/CD", "AWS", "Linux", "Shell", "Vercel", "WireGuard"] },
  { title: "Tools & practices", tools: ["Git", "GitHub", "Postman", "Agile/Kanban", "SDLC", "UAT", "Documentation", "AI-assisted development"] },
];

const capabilities = [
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
];

const projects = [
  {
    title: "Polling App",
    date: "Aug – Sep 2025",
    description: "A full-stack polling app where users create polls, share unique links and QR codes, and see results update in real time.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    href: "https://github.com/BrianBett125/Polling-App",
  },
  {
    title: "SkillUp",
    date: "Sep – Nov 2024",
    description: "A structured learning platform connecting learners with educational content and tracking their progress.",
    stack: ["ALX Specialization Project", "Back-end"],
    href: "https://github.com/BrianBett125/skillup",
  },
  {
    title: "Nail It",
    date: "Aug – Sep 2024",
    description: "A construction-site stock management system giving quantity surveyors visibility into materials, usage, and low-stock levels.",
    stack: ["JavaScript", "HTML", "CSS"],
    href: "https://github.com/BrianBett125/Nail_It",
  },
  {
    title: "Maarifa",
    date: "2025",
    description: "An AI-powered learning platform with structured learning journals, personalized paths, rich-text notes, full-text search, and progress analytics.",
    stack: ["Python", "Django", "PostgreSQL"],
    href: "https://github.com/BrianBett125/Maarifa",
  },
  {
    title: "Brian Bett Portfolio",
    date: "2025",
    description: "My personal portfolio built with Next.js 15 and React 19, with dark and light themes, an MDX blog, a project showcase, and a contact flow.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://github.com/BrianBett125/brian-portoflio",
  },
  {
    title: "Simple Shell",
    date: "2023",
    description: "A UNIX command-line shell written from scratch in C, handling command parsing and process execution. Team project with Jeremy Muthoga.",
    stack: ["C"],
    href: "https://github.com/BrianBett125/simple_shell",
  },
];

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <p className="section-kicker"><span>{number}</span>{children}</p>;
}

export default function PortfolioHome({ posts = [] }: { posts?: Post[] }) {
  return (
    <div className="portfolio-page w-full overflow-hidden">
      <section id="top" className="hero-section w-full px-5 sm:px-8">
        <div className="hero-wrap">
          <div className="hero-copy">
            <p className="hero-location"><MapPinIcon aria-hidden="true" /> {profile.location} · Software Engineer</p>
            <p className="hero-overline">Backend & Full-Stack · Java · Python</p>
            <h1>Building dependable software for real-world work.</h1>
            <p className="hero-intro">
              I&apos;m Brian Bett Kipkoech, a software engineer with 3+ years
              of experience building, deploying, and maintaining backend and
              full-stack applications.
            </p>
            <p className="hero-detail">
              From an Internet Billing System integrating M-Pesa, RADIUS, and
              MikroTik to enterprise HR and payroll platforms, I turn
              operational needs into software people can rely on.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">View selected work <ArrowRightIcon aria-hidden="true" /></a>
              <a className="button button-secondary" href={`mailto:${profile.email}`}>Get in touch <EnvelopeIcon aria-hidden="true" /></a>
            </div>
            <div className="hero-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon aria-hidden="true" /></a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon aria-hidden="true" /></a>
              <a href="#experience">Explore my experience <ArrowDownIcon aria-hidden="true" /></a>
            </div>
          </div>
          <figure className="hero-portrait">
            <div className="portrait-frame">
              <Image
                src="/images/brian-bett-profile.png"
                alt="Brian Bett Kipkoech"
                width={800}
                height={800}
                priority
                sizes="(max-width: 800px) 80vw, 440px"
              />
              <span className="portrait-mark" aria-hidden="true">BB</span>
            </div>
            <figcaption>
              <span>{profile.name}</span>
              <span>{profile.location}</span>
            </figcaption>
          </figure>
        </div>
        <div className="hero-stack">
          <span>Core stack</span>
          <p>Java · Spring Boot · Python · Django · PostgreSQL · Docker · TypeScript</p>
        </div>
      </section>

      <section className="metrics-section" aria-label="Professional highlights">
        <div className="metrics-grid">
          {[
            ["3+", "years of experience"],
            ["6", "professional roles"],
            ["15", "UAT modules covered"],
            ["6", "featured projects"],
          ].map(([value, label]) => (
            <div className="metric-item" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="story" className="content-section story-section">
        <div className="section-heading">
          <SectionLabel number="01">The story</SectionLabel>
          <h2>Software that keeps important work moving.</h2>
        </div>
        <div className="story-copy">
          <p>
            I build technology for teams doing practical, essential work. My
            experience spans internet billing, HR and payroll, client web and
            mobile applications, and speech and language data for AI systems.
          </p>
          <p>
            I enjoy work where backend design meets real operations: shaping
            data, connecting services, protecting access, and making software
            understandable to the people who depend on it.
          </p>
          <p>
            My day-to-day tools include Java and Spring Boot, Python and
            Django, PostgreSQL, Docker, and modern web technologies. I also
            bring hands-on experience with payments, RADIUS authentication,
            CI/CD, UAT, and technical documentation.
          </p>
          <blockquote>
            Good software should make complex work clearer, safer, and easier
            to carry out.
          </blockquote>
        </div>
      </section>

      <section id="experience" className="content-section experience-section">
        <div className="section-heading">
          <SectionLabel number="02">Experience</SectionLabel>
          <h2>Where I&apos;ve contributed.</h2>
          <p>Backend engineering, business applications, and data quality across Kenya and remote teams.</p>
        </div>
        <div className="experience-list">
          {profile.experience.map((role, index) => (
            <article className="experience-card" key={`${role.company}-${role.role}`}>
              <div className="experience-meta">
                <span className="timeline-index">0{index + 1}</span>
                <span>{role.startDate} – {role.endDate}</span>
              </div>
              <div className="experience-body">
                <div className="experience-title">
                  <div>
                    <h3>{role.role}</h3>
                    <p>{role.company} <span>·</span> {role.location}</p>
                  </div>
                  {index === 0 && <span className="current-badge">Current</span>}
                </div>
                <p className="experience-summary">{role.summary}</p>
                <ul>
                  {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="content-section skills-section">
        <div className="section-heading">
          <SectionLabel number="03">Skills</SectionLabel>
          <h2>Tools for the whole software lifecycle.</h2>
          <p>From language and data modelling to deployment, quality assurance, and handover.</p>
        </div>
        <div className="skill-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.title}>
              <p className="card-label">{group.tools.length} skills</p>
              <h3>{group.title}</h3>
              <div className="tag-list">
                {group.tools.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="platforms-block">
          <div className="platforms-head">
            <div>
              <p className="platforms-eyebrow">Integrations delivered</p>
              <h3 className="platforms-title">
                Platforms I&apos;ve <span className="platforms-accent">connected.</span>
              </h3>
            </div>
            <p className="platforms-desc">
              Payments, messaging, tax, banking, networking and cloud APIs, wired into production systems.
            </p>
          </div>
          <ul className="platform-grid">
            {profile.connectedPlatforms.map((platform) => (
              <li className="platform-card" key={platform.name}>
                <div className="platform-logo">
                  {platform.logo ? (
                    <img
                      className="platform-logo-img"
                      src={platform.logo}
                      alt=""
                      width={96}
                      height={48}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <span className="platform-logo-mark" style={{ color: platform.markColor }}>
                      {platform.mark}
                    </span>
                  )}
                </div>
                <div>
                  <p className="platform-name">{platform.name}</p>
                  <p className="platform-detail">{platform.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="capabilities" className="content-section capabilities-section">
        <div className="section-heading">
          <SectionLabel number="04">What I build</SectionLabel>
          <h2>Useful systems, end to end.</h2>
          <p>Turning business requirements into maintainable services and clear workflows.</p>
        </div>
        <div className="capability-grid">
          {capabilities.map((item) => (
            <article className="capability-card" key={item.number}>
              <span className="capability-number">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="tag-list">
                {item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="work" className="content-section work-section">
        <div className="section-heading">
          <SectionLabel number="05">Selected work</SectionLabel>
          <h2>Things I&apos;ve built.</h2>
          <p>Projects from client and independent work, with the technologies and repositories behind them.</p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className={`project-card project-card-${index + 1}`} key={project.title}>
              <div className="project-card-top">
                <span className="project-index">0{index + 1}</span>
                <span className="project-date">{project.date}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">
                {project.stack.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
              </div>
              <a className="text-link" href={project.href} target="_blank" rel="noreferrer">
                View project on GitHub <ArrowUpRightIcon aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="education" className="content-section learning-section">
        <div className="section-heading">
          <SectionLabel number="06">Learning</SectionLabel>
          <h2>Learning, on record.</h2>
          <p>Formal software engineering study and focused certifications.</p>
        </div>
        <div className="learning-grid">
          <div className="education-panel">
            <p className="card-label">Education</p>
            {profile.education.map((item) => (
              <article className="education-item" key={item.institution}>
                <span>{item.startDate} – {item.endDate}</span>
                <h3>{item.institution}</h3>
                <p>{item.qualification}</p>
                <strong>{item.details}</strong>
              </article>
            ))}
            <div className="language-note">
              <span>Languages</span>
              <p>English · Fluent <i /> Swahili · Fluent</p>
            </div>
          </div>
          <div className="certification-panel">
            <p className="card-label">Certifications</p>
            <div className="certification-list">
              {profile.certifications.map((item) => (
                <article className="certification-item" key={`${item.issuer}-${item.name}`}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.issuer}</p>
                  </div>
                  <a href={item.url} target="_blank" rel="noopener noreferrer" aria-label={`Credential details: ${item.name}`}>
                    <span>View certificate</span>
                    <ArrowUpRightIcon aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
            <p className="credential-note">Each link opens the certificate document for that credential.</p>
          </div>
        </div>
      </section>

      <section id="writing" className="content-section writing-section">
        <div className="section-heading">
          <SectionLabel number="07">Notes from the work</SectionLabel>
          <h2>Ideas shaped by building software.</h2>
          <p>Writing on engineering judgment, systems, and useful work in the age of AI.</p>
        </div>
        <div className="writing-grid">
          {posts.map((post) => (
            <article className="writing-card" key={post.slug}>
              <div className="writing-meta">
                <span>{post.date?.slice(0, 7) ?? "Field notes"}</span>
                <span>{post.readingTime} min read</span>
              </div>
              <h3><Link href={`/blog/${post.slug}`}>{post.title}</Link></h3>
              <p>{post.description}</p>
              <Link className="text-link" href={`/blog/${post.slug}`}>
                Read note <ArrowRightIcon aria-hidden="true" />
              </Link>
            </article>
          ))}
          <Link className="writing-index-link" href="/blog">
            Browse all writing <ArrowUpRightIcon aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="contact-inner">
          <SectionLabel number="08">Get in touch</SectionLabel>
          <h2>Have a system to build or improve?</h2>
          <p>I&apos;m open to backend and full-stack software engineering opportunities and thoughtful collaborations.</p>
          <div className="contact-links">
            <a className="button button-primary" href={`mailto:${profile.email}`}>Email Brian <ArrowRightIcon aria-hidden="true" /></a>
            <a href="tel:+254728085834"><PhoneIcon aria-hidden="true" /> {profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon aria-hidden="true" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
