const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const clean = (value) => (value == null ? "" : String(value).trim());

export const hasContent = (entry) =>
  Object.entries(entry).some(
    ([key, value]) =>
      key !== "id" && typeof value === "string" && value.trim() !== ""
  );

const bulletCount = (entry) =>
  String(entry.bullets == null ? "" : entry.bullets)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean).length;

const filled = (list) => (list || []).filter(hasContent);

/**
 * Per-section readiness: "complete" | "partial" | "empty".
 * Drives the stamped states and solid/hatched/dotted fills on each plate.
 */
export function computeLevels(resume) {
  const c = resume.contact || {};
  const contactTouched = [
    c.fullName,
    c.title,
    c.email,
    c.phone,
    c.location,
    c.linkedin,
    c.website,
  ].some((v) => clean(v));

  const experience = filled(resume.experience);
  const projects = filled(resume.projects);
  const volunteer = filled(resume.volunteer);
  const education = filled(resume.education);
  const languages = filled(resume.languages);
  const certifications = filled(resume.certifications);
  const awards = filled(resume.awards);
  const skillTags = String(resume.skills || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const summary = clean(resume.summary);

  const customSections = (resume.customSections || []).map((section) => ({
    ...section,
    entries: filled(section.entries),
  }));
  const customTouched =
    customSections.some((s) => clean(s.title)) || customSections.length > 0;
  const customComplete = customSections.some(
    (s) => clean(s.title) && s.entries.length > 0
  );

  const grad = (empty, partial, complete) =>
    complete ? "complete" : partial ? "partial" : "empty";

  return {
    contact: grad(
      !contactTouched,
      contactTouched,
      Boolean(clean(c.fullName)) &&
        EMAIL_RE.test(clean(c.email)) &&
        Boolean(clean(c.phone))
    ),
    summary: grad(!summary, summary.length > 0, summary.length >= 40),
    experience: grad(
      experience.length === 0,
      experience.length > 0,
      experience.length > 0 &&
        experience.every(
          (e) => clean(e.role) && clean(e.company) && bulletCount(e) >= 2
        )
    ),
    projects: grad(
      projects.length === 0,
      projects.length > 0,
      projects.some((p) => clean(p.name) && bulletCount(p) >= 1)
    ),
    volunteer: grad(
      volunteer.length === 0,
      volunteer.length > 0,
      volunteer.length > 0 &&
        volunteer.every((e) => clean(e.role) && clean(e.organization))
    ),
    education: grad(
      education.length === 0,
      education.length > 0,
      education.length > 0 &&
        education.every((e) => clean(e.degree) && clean(e.school))
    ),
    skills: grad(
      skillTags.length === 0,
      skillTags.length > 0,
      skillTags.length >= 5
    ),
    languages: grad(
      languages.length === 0,
      languages.length > 0,
      languages.length > 0 &&
        languages.every((l) => clean(l.name) && clean(l.proficiency))
    ),
    certifications: grad(
      certifications.length === 0,
      certifications.length > 0,
      certifications.length > 0 &&
        certifications.every((e) => clean(e.name) && clean(e.issuer))
    ),
    awards: grad(
      awards.length === 0,
      awards.length > 0,
      awards.length > 0 &&
        awards.every((e) => clean(e.name) && clean(e.issuer))
    ),
    custom: grad(!customTouched, customTouched, customComplete),
  };
}
