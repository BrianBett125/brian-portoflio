import {
  isVerifiedCertification,
  isVerifiedEducation,
  isVerifiedExperience,
  isVerifiedProfileText,
  profile,
} from "../src/content/profile";
import { getProjectBySlug } from "../lib/projects";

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
    expect(profile.education).toHaveLength(1);
    expect(profile.education.every(isVerifiedEducation)).toBe(true);
    expect(profile.certifications).toHaveLength(8);
    expect(profile.certifications.every(isVerifiedCertification)).toBe(true);
    expect(profile.education.map((item) => item.qualification).join(" ")).not.toMatch(/diploma/i);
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

  test("lists the connected platforms in the reference order", () => {
    expect(profile.connectedPlatforms.map((platform) => platform.name)).toEqual([
      "Safaricom M-Pesa",
      "Africa's Talking",
      "KRA iTax",
      "PayPal",
      "MikroTik",
      "WhatsApp",
      "Microsoft",
      "Google",
    ]);
    profile.connectedPlatforms.forEach((platform) => {
      const hasLogo = Boolean(platform.logo);
      const hasMark = Boolean(platform.mark);
      expect(hasLogo || hasMark).toBe(true);
      expect(hasLogo && hasMark).toBe(false);
    });
  });

  test.each([
    ["skillup", "SkillUp"],
    ["polling-app", "Polling App"],
    ["learning-log", "Learning Log"],
    ["nail-it", "Nail It"],
    ["simple-shell", "Simple Shell"],
    ["internet-billing-system", "Internet Billing System"],
  ])("provides a case study for %s", (slug, title) => {
    expect(getProjectBySlug(slug)).toMatchObject({ title });
    const project = getProjectBySlug(slug);
    expect(project?.myRole).toBeTruthy();
    expect(project?.keyDecisions?.length).toBeGreaterThan(0);
    expect(project?.architecture.length).toBeGreaterThan(0);
  });

  test("keeps private client billing work free of a source link", () => {
    expect(getProjectBySlug("internet-billing-system")?.githubLink).toBeUndefined();
  });
});
