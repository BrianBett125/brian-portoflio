import {
  isVerifiedCertification,
  isVerifiedEducation,
  isVerifiedExperience,
  isVerifiedProfileText,
  profile,
} from "../src/content/profile";
import { getProjectBySlug } from "../lib/projects";
import { projects } from "../src/content/projects";
import { skillGroups } from "../src/content/portfolio";

describe("recruiter profile content", () => {
  test("contains the supplied identity, availability, and stack", () => {
    expect(profile).toMatchObject({
      name: "Brian Bett Kipkoech",
      headline: "Software Engineer · Backend & Full-Stack",
      availability: "Nairobi, Kenya · Open to opportunities",
      email: "brianbett756@gmail.com",
    });
    expect(profile.stack).toEqual(expect.arrayContaining(["Java", "Spring Boot", "Python", "Django", "TypeScript", "React", "Next.js", "PostgreSQL", "Docker"]));
  });

  test("does not publish invented testimonials", () => {
    expect(profile.testimonials).toEqual([]);
  });

  test("publishes resume-verified experience, education, and certifications", () => {
    expect(isVerifiedProfileText(profile.now.currentFocus)).toBe(true);
    expect(profile.experience).toHaveLength(6);
    expect(profile.experience.every(isVerifiedExperience)).toBe(true);
    expect(profile.education).toHaveLength(3);
    expect(profile.education.every(isVerifiedEducation)).toBe(true);
    expect(profile.certifications).toHaveLength(8);
    expect(profile.certifications.every(isVerifiedCertification)).toBe(true);
    const educationText = profile.education
      .map((item) => `${item.institution} ${item.qualification} ${item.details}`)
      .join(" ");
    expect(educationText).toMatch(/ALX · AI for Developers II.*95\/100/);
    expect(educationText).toMatch(/Stanford University School of Medicine.*Distinction/);
    expect(educationText).toMatch(/Holberton School.*88\.41\/100/);
    expect(educationText).not.toMatch(/Bureti|KCPE|KCSE|diploma/i);
    expect(profile.education.map((item) => item.summary).join(" ")).toMatch(/automated testing/);
    expect(profile.education.map((item) => item.summary).join(" ")).toMatch(/multi-omics/);
    expect(profile.education.map((item) => item.summary).join(" ")).toMatch(/REST APIs/);
    expect(profile.education.map((item) => item.summary).join(" ")).toMatch(/web fundamentals/);
  });

  test("gives every certification a complete issuer and a usable destination", () => {
    expect(profile.certifications).toHaveLength(8);
    profile.certifications.forEach((certification) => {
      expect(certification.issuer.trim()).not.toHaveLength(0);
      expect(isVerifiedProfileText(certification.issuer)).toBe(true);
      expect(certification.url).toMatch(/^(https:\/\/|\/)[^\s]+$/);
    });
    expect(profile.certifications.filter((item) => item.url?.startsWith("/"))).toHaveLength(1);
  });

  test("lists only project-verified integration services and avoids endorsement language", () => {
    expect(profile.connectedPlatforms.map((platform) => platform.name)).toEqual([
      "Google",
      "GitHub",
    ]);
    expect(profile.connectedPlatforms.map((platform) => platform.detail)).toEqual([
      "OAuth sign-in",
      "OAuth sign-in",
    ]);
    expect(profile.connectedPlatforms.map((platform) => platform.context)).toEqual([
      "Maarifa · project",
      "Maarifa · project",
    ]);
    expect(profile.connectedPlatforms.map((platform) => platform.contextHref)).toEqual([
      "/projects/maarifa",
      "/projects/maarifa",
    ]);
    profile.connectedPlatforms.forEach((platform) => {
      const hasLogo = Boolean(platform.logo);
      expect(hasLogo).toBe(true);
    });
  });

  test("keeps Ikonex content at a high level and removes implementation associations", () => {
    const currentRole = profile.experience[0];
    const publicRoleText = [currentRole.summary, ...currentRole.highlights, ...(currentRole.tools ?? [])].join(" ");

    expect(currentRole).toMatchObject({
      company: "Ikonex Systems",
      role: "Software Engineer",
      location: "Nairobi, Kenya",
      startDate: "Feb 2026",
      endDate: "Present",
    });
    expect(currentRole.tools).toBeUndefined();
    expect(publicRoleText).not.toMatch(/billing|FreeRADIUS|PostgreSQL|MikroTik|M-Pesa|Africa's Talking|WireGuard|Docker|CI\/CD|thousands|15 modules|latency|throughput|UAT/i);
    expect(profile.connectedPlatforms.some((platform) => platform.context?.includes("Ikonex"))).toBe(false);
  });

  test("keeps every toolbox item backed by a project, the profile stack, or a role record", () => {
    const projectTools = projects.flatMap((project) => project.techStack);
    const roleTools = profile.experience.flatMap((role) => role.tools ?? []);
    const supportedTools = new Set([...profile.stack, ...projectTools, ...roleTools].map((tool) => tool.toLowerCase()));
    const toolboxTools = skillGroups.flatMap((group) => group.tools);

    toolboxTools.forEach((tool) => expect(supportedTools.has(tool.toLowerCase())).toBe(true));
    expect(toolboxTools).not.toContain("AWS");
  });

  test("documents public project integrations without employer attribution", () => {
    expect(getProjectBySlug("maarifa")?.architecture.join(" ")).toMatch(/Optional Google and GitHub OAuth sign-in/);
    expect(getProjectBySlug("nail-it")?.architecture.join(" ")).toMatch(/Web Share API.*desktop falls back to copying/);
  });

  test("links every certification to its certificate document, not an issuer homepage", () => {
    // Regression guard: each credential must open the certificate/transcript
    // document itself (hosted drive file or local certificate PDF), never the
    // issuing organization's general landing page.
    const certificateDocument =
      /^(https:\/\/drive\.google\.com\/file\/d\/[\w-]+\/view|\/certifications\/[\w.-]+)$/;

    profile.certifications.forEach((certification) => {
      expect(certification.url).toMatch(certificateDocument);
    });

    // Pin the exact documents so a swapped-but-well-formed Drive id cannot pass.
    const expectedDriveIds = [
      "1trTX3xnu8pVv36RqYz3FcrYn4odt23c-",
      "11-gx3o1oJwGk-hlCF65kyY74BMkCnAMi",
      "15SFHPwmIlln_AZPLreOS85fM23GJWSHR",
      "1Q7IJk2Q3X3ZDICVzi4YxGdgi9m_e_3_h",
      "1i_cmh_u-Zwj5g5d1aPl3f5jxD3jmEW9e",
      "1hqr9KacSk4gt8dPp6lZKRxhIsDJq5UF1",
      "10C4kXjj8u-txczy0iDG5k0K3Dc7rYcoF",
    ];
    const driveIds = profile.certifications
      .map((certification) => certification.url?.match(/drive\.google\.com\/file\/d\/([\w-]+)\/view/)?.[1])
      .filter(Boolean);
    expect(driveIds).toEqual(expectedDriveIds);
  });

  test.each([
    ["skillup", "SkillUp"],
    ["polling-app", "Polling App"],
    ["maarifa", "Maarifa"],
    ["nail-it", "Nail It"],
    ["simple-shell", "Simple Shell"],
    ["developer-portfolio", "Developer Portfolio"],
  ])("provides a case study for %s", (slug, title) => {
    expect(getProjectBySlug(slug)).toMatchObject({ title });
    const project = getProjectBySlug(slug);
    expect(project?.keyDecisions?.length).toBeGreaterThan(0);
    expect(project?.architecture.length).toBeGreaterThan(0);
  });

  test("keeps Ikonex billing work out of project content", () => {
    expect(projects.some((project) => project.slug.includes("billing"))).toBe(false);
    expect(getProjectBySlug("internet-billing-simulation")).toBeUndefined();
  });
});
