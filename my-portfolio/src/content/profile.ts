export type Experience = {
  anchorId?: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  summary: string;
  highlights: string[];
  tools?: string[];
};

export type Education = {
  institution: string;
  qualification: string;
  startDate: string;
  endDate: string;
  details: string;
  summary: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date?: string;
  url?: string;
};

export type ConnectedPlatform = {
  name: string;
  detail: string;
  logo?: string;
  context?: string;
  contextHref?: string;
  mark?: string;
  markColor?: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  photo?: string;
};

const UNVERIFIED_MARKER = "[TODO:";

/** Keeps draft profile details out of the public site until they are verified. */
export function isVerifiedProfileText(value: string | undefined): value is string {
  return Boolean(value && !value.includes(UNVERIFIED_MARKER));
}

export function isVerifiedExperience(entry: Readonly<Experience>): boolean {
  return [entry.company, entry.role, entry.location, entry.startDate, entry.endDate, entry.summary]
    .every(isVerifiedProfileText);
}

export function isVerifiedEducation(entry: Readonly<Education>): boolean {
  return [entry.institution, entry.qualification, entry.startDate, entry.endDate, entry.details, entry.summary]
    .every(isVerifiedProfileText);
}

export function isVerifiedCertification(entry: Readonly<Certification>): boolean {
  return isVerifiedProfileText(entry.name)
    && isVerifiedProfileText(entry.issuer)
    && (!entry.date || isVerifiedProfileText(entry.date));
}

export const profile = {
  name: "Brian Bett Kipkoech",
  headline: "Software Engineer · Backend & Full-Stack",
  valueStatement:
    "I build dependable backend and full-stack applications with Java, Spring Boot, Python, Django, PostgreSQL, and Docker.",
  yearsExperience: "Over 3 years",
  availability: "Nairobi, Kenya · Open to opportunities",
  email: "brianbett756@gmail.com",
  phone: "+254 728 085 834",
  github: "https://github.com/BrianBett125",
  linkedin: "https://linkedin.com/in/brian-bett-kipkoech",
  roles: ["Full-Stack Engineer", "Backend Engineer", "Freelance Engineer"],
  location: "Nairobi, Kenya",
  now: {
    updated: "2026",
    currentFocus: "Backend systems, secure integrations, and production operations.",
    learning: "Backend systems, secure integrations, and production operations.",
    note: "Building software for dependable day-to-day operations.",
  },
  stack: [
    "Java",
    "Spring Boot",
    "Python",
    "Django",
    "PostgreSQL",
    "Docker",
    "TypeScript",
    "React",
    "Next.js",
  ],
  experience: [
    {
      company: "Ikonex Systems",
      anchorId: "experience-ikonex-systems",
      role: "Software Engineer",
      location: "Nairobi, Kenya",
      startDate: "Feb 2026",
      endDate: "Present",
      summary: "Building a production Internet Billing System using Java, Spring Boot, and PostgreSQL.",
      highlights: [
        "Design backend services for a billing system built to support thousands of concurrent users.",
        "Integrate FreeRADIUS, PostgreSQL, MikroTik hotspot infrastructure, and M-Pesa payments.",
        "Build configurable SMS alerts with Africa's Talking as a delivery provider.",
        "Implement secure authentication and VPN-gated device registration over WireGuard.",
        "Lead Docker and CI/CD deployments, and optimize latency and throughput.",
        "Built UAT coverage across 15 modules and authored API documentation and a user manual.",
        "Collaborate with frontend, DevOps, and product teams; mentor fellow engineers.",
      ],
      tools: ["Java", "Spring Boot", "PostgreSQL", "FreeRADIUS", "MikroTik", "M-Pesa", "Africa's Talking", "WireGuard", "Docker", "CI/CD"],
    },
    {
      company: "Upwork · Self-employed",
      anchorId: "experience-upwork",
      role: "Software Engineer (Contract & Consulting)",
      location: "Remote",
      startDate: "2022",
      endDate: "Present",
      summary: "Deliver backend services, REST APIs, and full-stack features for client web and mobile applications.",
      highlights: [
        "Build with Python, Django, Java, and Spring Boot; model PostgreSQL and MySQL data for demanding workloads.",
        "Implement authentication, role-based access, validation, payments, webhooks, and background jobs.",
        "Containerize and deploy applications to Linux and cloud environments with CI/CD pipelines.",
        "Write automated tests, debug production issues, and provide API documentation and handover guides.",
        "Translate business requirements into technical plans and communicate progress across the SDLC.",
      ],
      tools: ["Python", "Django", "Java", "Spring Boot", "PostgreSQL", "MySQL", "Docker", "Linux", "CI/CD"],
    },
    {
      company: "Jeenie Data Services",
      role: "AI Data Quality Engineer · Speech & Language Systems",
      location: "Remote · Part-time",
      startDate: "Dec 2025",
      endDate: "Present",
      summary: "Evaluate speech and language datasets for AI training pipelines.",
      highlights: [
        "Assess transcription accuracy and audio quality against structured metrics.",
        "Find and resolve labeling inconsistencies across multilingual corpora.",
        "Transcribe, translate, and label data for speech recognition, machine translation, and NLP.",
        "Work with data operations teams to improve accuracy standards and evaluation workflows.",
      ],
    },
    {
      company: "Genuity Communication Technology",
      role: "Software Developer",
      location: "Kenya",
      startDate: "Dec 2022",
      endDate: "Oct 2025",
      summary: "Stabilized enterprise HR and payroll software and improved core operational modules.",
      highlights: [
        "Diagnosed complex defects in a legacy HR and payroll codebase, improving reliability and performance.",
        "Optimized salary computation, statutory deductions, and payroll compliance workflows.",
        "Enhanced employee lifecycle, leave and attendance, performance, recruitment, and self-service modules.",
        "Refactored legacy components for maintainability, scalability, and alignment with evolving business rules.",
      ],
    },
    {
      company: "Winners Chapel",
      role: "ICT Expert",
      location: "Kenya",
      startDate: "Jan 2021",
      endDate: "Nov 2022",
      summary: "Maintained IT infrastructure and supported web, streaming, and audiovisual services.",
      highlights: [
        "Managed computers, networks, and peripherals and resolved hardware and software issues.",
        "Performed data backups and security checks, and maintained the organization's website.",
        "Supported live streaming and audiovisual systems.",
      ],
    },
    {
      company: "Muhoroni Sugar Factory",
      role: "Information Systems Technician Attaché",
      location: "Kenya",
      startDate: "Sep 2019",
      endDate: "Nov 2019",
      summary: "Supported business systems for cane purchasing and packaging.",
      highlights: [
        "Verified data integrity, performed backups, and supported server and network maintenance.",
      ],
    },
  ] satisfies Experience[],
  education: [
    {
      institution: "ALX · AI for Developers II",
      qualification: "Artificial Intelligence for Developers",
      startDate: "Aug 2025",
      endDate: "Sep 2025",
      details: "Excellent · 95/100",
      summary: "AI-native workflows in code generation, refactoring, debugging, automated testing, and deployment pipelines.",
    },
    {
      institution: "Stanford University School of Medicine",
      qualification: "Fundamentals of Data Science in Precision Medicine and Cloud Computing",
      startDate: "May 2025",
      endDate: "Jul 2025",
      details: "Distinction",
      summary: "Applied Python, R, cloud computing, and AI/ML to biomedical, clinical, multi-omics, and wearable-device data; participated in Stanford Data Ocean study groups.",
    },
    {
      institution: "Holberton School of Computer Science · ALX",
      qualification: "Software Engineering · Back-End Specialization",
      startDate: "Nov 2023",
      endDate: "Jan 2025",
      details: "Distinction · 88.41/100",
      summary: "Intensive, peer-driven study of C, Python, Linux, algorithms, systems engineering, DevOps, web fundamentals, Flask, Django, REST APIs, databases, and architecture.",
    },
  ] satisfies Education[],
  certifications: [
    {
      name: "AI for Developers II · 95/100",
      issuer: "ALX",
      date: "",
      url: "https://drive.google.com/file/d/1trTX3xnu8pVv36RqYz3FcrYn4odt23c-/view",
    },
    {
      name: "Software Engineering",
      issuer: "Holberton School of Computer Science · ALX",
      date: "",
      url: "/certifications/alx-software-engineering.pdf",
    },
    {
      name: "Data Science in Precision Medicine and Cloud Computing · Distinction",
      issuer: "Stanford University School of Medicine · Department of Genetics",
      date: "",
      url: "https://drive.google.com/file/d/11-gx3o1oJwGk-hlCF65kyY74BMkCnAMi/view",
    },
    {
      name: "Digital Skills for Africa",
      issuer: "Google",
      date: "",
      url: "https://drive.google.com/file/d/15SFHPwmIlln_AZPLreOS85fM23GJWSHR/view",
    },
    {
      name: "Introduction to Artificial Intelligence",
      issuer: "Google",
      date: "",
      url: "https://drive.google.com/file/d/1Q7IJk2Q3X3ZDICVzi4YxGdgi9m_e_3_h/view",
    },
    {
      name: "Maximize Productivity with AI Tools",
      issuer: "Google",
      date: "",
      url: "https://drive.google.com/file/d/1i_cmh_u-Zwj5g5d1aPl3f5jxD3jmEW9e/view",
    },
    {
      name: "Computer Applications",
      issuer: "REH-BAK ICT Centre",
      date: "",
      url: "https://drive.google.com/file/d/1hqr9KacSk4gt8dPp6lZKRxhIsDJq5UF1/view",
    },
    {
      name: "Basic Certificate Course",
      issuer: "Word of Faith Bible Institute · Winners Chapel International",
      date: "",
      url: "https://drive.google.com/file/d/10C4kXjj8u-txczy0iDG5k0K3Dc7rYcoF/view",
    },
  ] as Certification[],
  connectedPlatforms: [
    { name: "Safaricom M-Pesa", detail: "Payment integration", context: "Ikonex Systems · Software Engineer", contextHref: "/#experience-ikonex-systems", logo: "/logos/mpesa.png" },
    { name: "Africa's Talking", detail: "Configurable SMS alerts", context: "Ikonex Systems · Software Engineer", contextHref: "/#experience-ikonex-systems", logo: "/logos/africastalking.png" },
    { name: "MikroTik", detail: "Hotspot network access", context: "Ikonex Systems · Software Engineer", contextHref: "/#experience-ikonex-systems", logo: "/logos/mikrotik.svg" },
    { name: "Google", detail: "OAuth sign-in", context: "Maarifa · project", contextHref: "/projects/maarifa", logo: "/logos/google-g.png" },
  ] satisfies ConnectedPlatform[],
  testimonials: [] as Testimonial[],
} as const;
