const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const clean = (value) => (value == null ? "" : String(value).trim());

export const hasContent = (entry) =>
  Object.entries(entry).some(
    ([key, value]) =>
      key !== "id" && typeof value === "string" && value.trim() !== ""
  );

export const bulletCount = (entry) =>
  String(entry.bullets == null ? "" : entry.bullets)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean).length;

const skillCount = (resume) =>  String(resume.skills == null ? "" : resume.skills)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean).length;

/**
 * The shared ATS readiness checks — consumed by the header readout
 * and the inspection slip so both always agree.
 * Sections the user hid from the resume are not nagged about.
 */
export function atsChecks(resume, hiddenSections = []) {
  const hidden = new Set(hiddenSections);
  const c = resume.contact || {};
  const experience = (resume.experience || []).filter(hasContent);
  const education = (resume.education || []).filter(hasContent);
  const skills = skillCount(resume);
  const summary = clean(resume.summary);

  const checks = [];

  if (!hidden.has("contact")) {
    checks.push(
      { ok: Boolean(clean(c.fullName)), text: "Add your full name", section: "contact" },
      { ok: EMAIL_RE.test(clean(c.email)), text: "Add a valid email address", section: "contact" },
      { ok: Boolean(clean(c.phone)), text: "Add a phone number", section: "contact" }
    );
  }

  if (!hidden.has("summary")) {
    checks.push({
      ok: summary.length >= 40,
      text: "Write a professional summary (2–3 sentences)",
      section: "summary",
    });
  }

  if (!hidden.has("experience")) {
    checks.push({
      ok:
        experience.length > 0 &&
        experience.every((e) => clean(e.role) && clean(e.company)),
      text: "Add work experience with job title and company",
      section: "experience",
    });
    checks.push({
      ok: experience.length > 0 && experience.every((e) => bulletCount(e) >= 2),
      text: "Give every job at least 2 achievement bullets",
      section: "experience",
    });
  }

  if (!hidden.has("education")) {
    checks.push({
      ok: education.length > 0,
      text: "Add at least one education entry",
      section: "education",
    });
  }

  if (!hidden.has("skills")) {
    checks.push({
      ok: skills >= 5,
      text: "List at least 5 relevant skills",
      section: "skills",
    });
  }

  return checks;
}

export function atsScore(resume, hiddenSections) {
  const checks = atsChecks(resume, hiddenSections);
  const passed = checks.filter((check) => check.ok).length;
  const total = checks.length;
  return {
    checks,
    passed,
    total,
    pct: total ? Math.round((passed / total) * 100) : 0,
    complete: total > 0 && passed === total,
  };
}
