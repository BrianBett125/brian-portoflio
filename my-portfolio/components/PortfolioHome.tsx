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
    description: "ALX Polly lets signed-in users create and manage polls while anyone with a poll link can vote and follow live results. It supports QR sharing, CSV exports, closing times, optional sign-in requirements, and results visibility settings. Voting is handled by a protected Postgres function with server-issued signed voter cookies, row-level security, and database-backed rate limits.",
    stack: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
    href: "https://github.com/BrianBett125/Polling-App",
    liveHref: "https://polling-app-green.vercel.app",
  },
  {
    title: "SkillUp",
    date: "Sep – Nov 2024",
    description: "A course marketplace for learners and instructors. Course discovery, searchable catalog filters, instructor content management, quizzes, assignments, progress tracking, grading, payments, reviews, and learning analytics are organized in one learning workflow.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    href: "https://github.com/BrianBett125/skillup",
    liveHref: "https://skillup-zeta.vercel.app",
  },
  {
    title: "Nail It",
    date: "2024",
    description: "A construction-site inventory app for recording materials and stock movements across sites. Owner, storekeeper, and viewer roles shape the available actions; material history, low-stock alerts, searchable reports, CSV exports, and offline movement syncing support work on active sites.",
    stack: ["JavaScript", "Firebase", "Vercel"],
    href: "https://github.com/BrianBett125/Nail_It",
    liveHref: "https://nail-it-iota.vercel.app",
  },
  {
    title: "Maarifa",
    date: "2025 – present",
    description: "Maarifa (Swahili for knowledge) is a learning platform for organizing topics and recording what you learn. Its configuration-first foundation stores settings, feature flags, roles, and workflows in the database; user-owned topics are protected server-side, with PostgreSQL, Redis, and Celery supporting the application.",
    stack: ["Python", "Django", "PostgreSQL 17", "pgvector", "Redis"],
    href: "https://github.com/BrianBett125/Maarifa",
    liveHref: "https://maarifa-virid.vercel.app",
  },
  {
    title: "Brian Bett Portfolio",
    date: "2025 – present",
    description: "This portfolio combines a responsive project showcase, case studies, MDX writing, analytics, and a validated contact flow. The Next.js application uses typed content, structured metadata, accessible navigation, and performance-conscious image and page rendering.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    href: "https://github.com/BrianBett125/brian-portoflio",
    liveHref: "https://brian-portoflio.vercel.app",
  },
  {
    title: "Simple Shell",
    date: "2023",
    description: "A team ALX project with Jeremy Muthoga: a basic command-line interface written in C for interacting with a UNIX-like system. This is a source-code project rather than a hosted web application.",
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
            <span className="portrait-orbit portrait-orbit-one" aria-hidden="true" />
            <span className="portrait-orbit portrait-orbit-two" aria-hidden="true" />
            <span className="portrait-float-card portrait-float-card-top" aria-hidden="true">
              <span className="portrait-float-dot" />
              Nairobi, Kenya
            </span>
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
            <span className="portrait-float-card portrait-float-card-bottom" aria-hidden="true">
              <span className="portrait-card-label">BUILDING WITH</span>
              Java <i /> Python <i /> PostgreSQL
            </span>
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

      <section id="work-with-me" className="work-with-me-section" aria-labelledby="work-with-me-title">
        <div className="work-with-me-inner">
          <div className="work-with-me-intro">
            <SectionLabel number="00">Work with me</SectionLabel>
            <h2 id="work-with-me-title">Let&apos;s make important work run better.</h2>
            <p>
              Full-time, contract, and product-focused collaboration are welcome.
              Share the problem, what success looks like, and where you need a hand.
            </p>
          </div>
          <div className="work-with-me-offers">
            {[
              ["Backend APIs & integrations", "Java/Spring Boot or Python/Django services, payments, authentication, and third-party systems."],
              ["Full-stack products", "Practical web products with React or Next.js, shaped around a dependable backend and real user workflows."],
              ["Architecture, QA & delivery", "System design, testing strategy, UAT planning, technical documentation, and production handover."],
            ].map(([title, description]) => (
              <article className="work-offer" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
            <a className="button button-primary work-with-me-cta" href={`mailto:${profile.email}?subject=Let%27s%20work%20together`}>
              Tell me what you&apos;re building <ArrowRightIcon aria-hidden="true" />
            </a>
          </div>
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
        <figure className="story-image">
          <div className="story-image-frame">
            <Image
              src="/images/brian-bett-at-work.jpeg"
              alt="Brian working at a desk with several laptops and a terminal open."
              width={1448}
              height={1086}
              sizes="(min-width: 470px) 430px, calc(100vw - 2.5rem)"
            />
          </div>
          <figcaption>
            A look at my workspace, where I build and test software against real-world needs.
          </figcaption>
        </figure>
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
                    <Image
                      className="platform-logo-img"
                      src={platform.logo}
                      alt=""
                      width={96}
                      height={48}
                      loading="lazy"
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
              <div className="project-links">
                {project.liveHref && (
                  <a className="text-link" href={project.liveHref} target="_blank" rel="noopener noreferrer">
                    Visit live app <ArrowUpRightIcon aria-hidden="true" />
                  </a>
                )}
                <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
                  View source on GitHub <ArrowUpRightIcon aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="approach" className="content-section approach-section">
        <div className="section-heading">
          <SectionLabel number="06">How I work</SectionLabel>
          <h2>Good engineering is a practice, not a shortcut.</h2>
          <p>A clear, accountable loop from understanding the problem through operating what we ship.</p>
        </div>
        <div className="approach-content">
          <ol className="approach-list">
            <li><strong>Understand first.</strong> Make the goal, users, constraints, and failure cases explicit.</li>
            <li><strong>Design with intent.</strong> Choose a small number of clear boundaries and record important trade-offs.</li>
            <li><strong>Verify the behavior.</strong> Review the code, run automated tests, and reproduce bugs before changing production paths.</li>
            <li><strong>Ship and observe.</strong> Use CI, deployment checks, and operational feedback to make releases dependable.</li>
            <li><strong>Own the lifecycle.</strong> Document limits and hand over systems so the next person can support them.</li>
          </ol>
          <div className="ai-practice">
            <p className="card-label">AI-assisted engineering</p>
            <p>
              I use AI to accelerate planning, implementation, testing, and debugging,
              while keeping design decisions and verification with the engineering team.
              Generated code is reviewed and run; fixes are checked with regression tests.
            </p>
          </div>
        </div>
      </section>

      <section id="beyond-code" className="content-section beyond-code-section">
        <div className="section-heading">
          <SectionLabel number="07">Beyond the terminal</SectionLabel>
          <h2>Curiosity keeps the work moving.</h2>
          <p>Ideas from books, engineering communities, and music find their way back into how I build.</p>
        </div>
        <div className="personal-notes">
          <details>
            <summary>What I read</summary>
            <p>Clean Code · The Pragmatic Programmer · Designing Data-Intensive Applications · System Design Interview · The Lean Startup</p>
          </details>
          <details>
            <summary>People and ideas I follow</summary>
            <p>Fireship · Theo (t3.gg) · TechWorld with Nana · Traversy Media · Syntax FM · The Changelog · Lex Fridman</p>
          </details>
          <details>
            <summary>When I&apos;m not coding</summary>
            <p>Lo-fi and classical music, coffee, and the occasional data-structures-and-algorithms puzzle.</p>
          </details>
        </div>
      </section>

      <section id="education" className="content-section learning-section">
        <div className="section-heading">
          <SectionLabel number="08">Education</SectionLabel>
          <h2>Learning, on record.</h2>
          <p>Applied software engineering, AI, and data science study with results earned through hands-on work.</p>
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
          <SectionLabel number="09">Notes from the work</SectionLabel>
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
          <SectionLabel number="10">Get in touch</SectionLabel>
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
