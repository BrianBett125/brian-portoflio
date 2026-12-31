export const homeNavigation = [
  { label: "Work", href: "/#work", sectionId: "work" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Toolbox", href: "/#toolbox", sectionId: "toolbox" },
  { label: "Integrations", href: "/#integrations", sectionId: "integrations" },
  { label: "About", href: "/#about", sectionId: "about" },
  { label: "Writing", href: "/#writing", sectionId: "writing" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
] as const;

export const homeCopy = {
  brandName: "Brian Bett",
  brandRole: "Software Engineer",
  heroTitle: "Backend systems that keep work moving.",
  heroIntro: "I build dependable backend and full-stack applications for real workflows.",
  workTitle: "Selected work",
  workDescription: "Systems and products shaped around the work people need to get done.",
  experienceTitle: "Experience",
  experienceDescription: "Engineering work across product software, systems, and data quality.",
  toolboxTitle: "Toolbox",
  toolboxDescription: "Browse the technologies I can connect to documented project work and experience.",
  storyTitle: "About",
  storyDescription: "From operational detail to software that holds up.",
  storyParagraphs: [
    "I’ve worked across business software, web and mobile applications, and speech and language data for AI systems.",
    "That work has taken me from shaping data and building application features to helping teams use software in their day-to-day work.",
    "My core stack includes Java and Spring Boot, Python and Django, PostgreSQL, Docker, and modern web technologies. I value clear APIs, careful testing, and software that is straightforward to maintain.",
  ],
  writingTitle: "Writing",
  writingDescription: "Notes on engineering judgment, systems, and useful work.",
  educationTitle: "Education & certificates",
  contactTitle: "Have a system to build or improve?",
  contactDescription: "Open to software engineering roles and collaborations.",
} as const;
