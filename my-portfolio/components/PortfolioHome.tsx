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
import { capabilities, languages, skillGroups } from "@/src/content/portfolio";
import { getFeaturedProjects, type Project } from "@/src/content/projects";
import type { Post } from "@/lib/posts";

type ProjectPreviewKind = "polling" | "learning" | "inventory";

function ProjectPreview({ kind }: { kind: ProjectPreviewKind }) {
  if (kind === "polling") {
    return (
      <div className="project-preview project-preview-polling" aria-hidden="true">
        <div className="preview-window-bar"><span /><span /><span /><b>ILLUSTRATIVE FLOW STUDY</b></div>
        <div className="preview-poll-layout">
          <div className="preview-poll-card">
            <span className="preview-status">RESULTS VIEW</span>
            <strong>Where should we meet?</strong>
            <span className="preview-option"><i /><span /></span>
            <span className="preview-option"><i /><span /></span>
            <span className="preview-option"><i /><span /></span>
          </div>
          <div className="preview-qr"><span /><span /><span /><i /></div>
        </div>
        <span className="preview-caption">ILLUSTRATIVE · CREATE <i /> SHARE <i /> PROTECT</span>
      </div>
    );
  }

  if (kind === "learning") {
    return (
      <div className="project-preview project-preview-learning" aria-hidden="true">
        <div className="preview-window-bar"><span /><span /><span /><b>ILLUSTRATIVE FLOW STUDY</b></div>
        <div className="preview-learning-layout">
          <div className="preview-learning-copy">
            <span className="preview-mini-label">YOUR LEARNING PATH</span>
            <strong>Build skills with direction.</strong>
            <span>Learn · Practice · Keep growing</span>
          </div>
          <div className="preview-course-stack">
            <span><i>01</i><b>Course discovery</b><em /></span>
            <span><i>02</i><b>Lessons & practice</b><em /></span>
            <span><i>03</i><b>Progress review</b><em /></span>
          </div>
        </div>
        <span className="preview-caption">ILLUSTRATIVE · COURSE TO PRACTICE</span>
      </div>
    );
  }

  return (
    <div className="project-preview project-preview-inventory" aria-hidden="true">
      <div className="preview-window-bar"><span /><span /><span /><b>ILLUSTRATIVE FLOW STUDY</b></div>
      <div className="preview-inventory-layout">
        <span className="preview-mini-label">MATERIALS AT A GLANCE</span>
        <div className="preview-inventory-row"><b>Cement</b><i /><span>IN STOCK</span></div>
        <div className="preview-inventory-row"><b>Steel bars</b><i /><span>LOW STOCK</span></div>
        <div className="preview-inventory-row"><b>Timber</b><i /><span>RECORDED</span></div>
        <div className="preview-inventory-footer"><span>Quantity · unit · date</span><span>CSV reports</span></div>
      </div>
      <span className="preview-caption">ILLUSTRATIVE · RECEIVE <i /> TRACK <i /> RECONCILE</span>
    </div>
  );
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return <p className="section-kicker"><span>{number}</span>{children}</p>;
}

export default function PortfolioHome({ posts = [], projects = getFeaturedProjects() }: { posts?: Post[]; projects?: Project[] }) {
  return (
    <div className="portfolio-page w-full overflow-hidden">
      <section id="top" className="hero-section w-full px-5 sm:px-8">
        <div className="hero-wrap">
          <div className="hero-copy">
            <p className="hero-location"><MapPinIcon aria-hidden="true" /> {profile.location} · Software Engineer</p>
            <p className="hero-overline">Backend & Full-Stack · Java · Python</p>
            <h1>Software that <span className="hero-highlight">keeps work moving.</span></h1>
            <p className="hero-intro">
              I&apos;m Brian Bett Kipkoech, a Nairobi-based engineer building
              dependable backend and full-stack products with Java, Spring Boot,
              Python, and PostgreSQL.
            </p>
            <p className="hero-detail">
              From billing and payments to HR and payroll, I turn operational
              workflows into software teams can rely on.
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
                unoptimized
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
          <div className="work-with-me-next">
            <p>Backend systems, full-stack products, billing and payments, HR workflows, and reliable delivery.</p>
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
          <h2>From operational detail to software that holds up.</h2>
        </div>
        <div className="story-copy">
          <p>
            I&apos;ve worked across internet billing, HR and payroll, client web
            and mobile applications, and speech and language data for AI systems.
          </p>
          <p>
            That work has taken me from shaping data and connecting services to
            protecting access and helping teams use the systems they depend on.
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
          <div className="story-practice" id="approach" aria-labelledby="story-practice-title">
            <p className="card-label">How I work</p>
            <h3 id="story-practice-title">Clarity, verification, ownership.</h3>
            <div className="story-principles">
              <p><span>01</span><strong>Understand the work.</strong> Make users, constraints, and failure cases clear.</p>
              <p><span>02</span><strong>Verify what ships.</strong> Test behavior and check the edge cases that matter.</p>
              <p><span>03</span><strong>Own the outcome.</strong> Observe releases and leave systems ready to support.</p>
            </div>
            <p className="story-outside-note" id="beyond-code">
              Away from the keyboard: engineering books, developer communities, coffee, and a good puzzle.
            </p>
          </div>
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
          <p>Four areas where engineering meets day-to-day operations.</p>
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
          <p>Verified production work, followed by selected public projects and product flows.</p>
        </div>
        <article className="current-system-card" aria-labelledby="current-system-title">
          <div className="current-system-copy">
            <p className="card-label">Current system · Private client work</p>
            <h3 id="current-system-title">Internet Billing System</h3>
            <p>{profile.experience[0].summary}</p>
            <div className="tag-list" aria-label="Internet Billing System technology">
              {["Java", "Spring Boot", "PostgreSQL", "FreeRADIUS", "MikroTik", "M-Pesa", "WireGuard"].map((tool) => (
                <span className="tag" key={tool}>{tool}</span>
              ))}
            </div>
          </div>
          <div className="current-system-flow" aria-label="Billing system integrations">
            <span className="system-flow-node">Subscriber</span>
            <span className="system-flow-line" aria-hidden="true" />
            <span className="system-flow-node">Network access</span>
            <span className="system-flow-line" aria-hidden="true" />
            <span className="system-flow-node">Billing &amp; payments</span>
            <div className="system-flow-stat">
              <strong>15</strong>
              <span>modules covered by UAT</span>
            </div>
          </div>
        </article>
        <div className="project-feature-grid">
          {projects.slice(0, 3).map((project, index) => (
            <article className={`project-card project-card-featured project-card-${index + 1}`} key={project.slug}>
              <div className="project-card-top">
                <span className="project-index">0{index + 1}</span>
                {project.homeYear && <span className="project-date">{project.homeYear}</span>}
              </div>
              {project.homePreview && <ProjectPreview kind={project.homePreview} />}
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tag-list">
                {project.techStack.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
              </div>
              <p className="project-outcome"><span>BUILT TO</span>{project.impact}</p>
              <div className="project-links">
                {project.liveDemoLink && (
                  <a className="text-link" href={project.liveDemoLink} target="_blank" rel="noopener noreferrer">
                    Visit live app <ArrowUpRightIcon aria-hidden="true" />
                  </a>
                )}
                {project.githubLink && <a className="text-link" href={project.githubLink} target="_blank" rel="noopener noreferrer">
                  View source on GitHub <ArrowUpRightIcon aria-hidden="true" />
                </a>}
              </div>
            </article>
          ))}
        </div>
        <div className="more-work-block">
          <div className="more-work-heading">
            <p className="card-label">More work</p>
            <span>Repositories and products across different parts of the stack.</span>
          </div>
          <div className="more-work-grid">
            {projects.slice(3).map((project, index) => (
              <article className="project-card project-card-more" key={project.slug}>
                <div className="project-card-top">
                  <span className="project-index">0{index + 4}</span>
                  {project.homeYear && <span className="project-date">{project.homeYear}</span>}
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <p className="project-outcome"><span>BUILT TO</span>{project.impact}</p>
                <div className="tag-list">
                  {project.techStack.map((tool) => <span className="tag" key={tool}>{tool}</span>)}
                </div>
                <div className="project-links">
                  {project.liveDemoLink && (
                    <a className="text-link" href={project.liveDemoLink} target="_blank" rel="noopener noreferrer">
                      Visit live app <ArrowUpRightIcon aria-hidden="true" />
                    </a>
                  )}
                  {project.githubLink && <a className="text-link" href={project.githubLink} target="_blank" rel="noopener noreferrer">
                    View source on GitHub <ArrowUpRightIcon aria-hidden="true" />
                  </a>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="content-section learning-section">
        <div className="section-heading">
          <SectionLabel number="06">Education</SectionLabel>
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
                <p className="education-summary">{item.summary}</p>
              </article>
            ))}
            <div className="language-note">
              <span>Languages</span>
            <p>{languages.map((language, index) => <span key={language}>{index > 0 && <i />}{language}</span>)}</p>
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
            <Link className="button button-secondary" href="/contact">Open contact form <ArrowRightIcon aria-hidden="true" /></Link>
            <a href="tel:+254728085834"><PhoneIcon aria-hidden="true" /> {profile.phone}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRightIcon aria-hidden="true" /></a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRightIcon aria-hidden="true" /></a>
          </div>
        </div>
      </section>
    </div>
  );
}
