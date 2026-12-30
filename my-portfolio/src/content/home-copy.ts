export const homeNavigation = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Writing", href: "/#writing", sectionId: "writing" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
] as const;

export const homeCopy = {
  brandName: "Brian Bett",
  brandRole: "Software Engineer",
  heroTitle: "Software that keeps work moving.",
  heroIntro: "I build dependable software for payments, operations, and the teams that keep work moving.",
  workTitle: "Selected work",
  workDescription: "Systems and products shaped around the work people need to get done.",
  experienceTitle: "Experience",
  experienceDescription: "Engineering work across billing, business software, and data quality.",
  toolboxTitle: "Toolbox",
  toolboxDescription: "Choose a tool to see selected projects whose recorded stack includes it.",
  storyTitle: "About",
  storyDescription: "From operational detail to software that holds up.",
  storyParagraphs: [
    "I’ve worked across internet billing, HR and payroll, web and mobile applications, and speech and language data for AI systems.",
    "That work has taken me from shaping data and connecting services to protecting access and helping teams use the systems they depend on.",
    "My day-to-day tools include Java and Spring Boot, Python and Django, PostgreSQL, Docker, and modern web technologies. I also work with payments, network authentication, CI/CD, UAT, and technical documentation.",
  ],
  writingTitle: "Writing",
  writingDescription: "Notes on engineering judgment, systems, and useful work.",
  educationTitle: "Education & certificates",
  contactTitle: "Have a system to build or improve?",
  contactDescription: "I’m open to backend and full-stack software engineering opportunities and thoughtful collaborations.",
} as const;
