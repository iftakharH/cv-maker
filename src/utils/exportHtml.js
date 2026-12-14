import { cefrSummary } from "./europass.js";

const esc = (value) =>
  String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

const clean = (value) => (value == null ? "" : String(value).trim());

export function formatRange(start, end, current) {
  const s = clean(start);
  const e = current ? "Present" : clean(end);
  if (s && e) return `${s} – ${e}`;
  return s || e || "";
}

const bulletLines = (value) =>
  String(value == null ? "" : value)
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

const skillTags = (value) =>
  String(value == null ? "" : value)
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

export const hasContent = (entry) =>
  Object.entries(entry).some(
    ([key, value]) =>
      key !== "id" && typeof value === "string" && value.trim() !== ""
  );

const filled = (list) => (list || []).filter(hasContent);

/**
 * Builds a standalone, self-contained HTML file of the resume:
 * single column, standard fonts, plain bullets — ATS-safe,
 * openable in any browser and printable from there too.
 */
export default function exportHtml(resume) {
  const c = resume.contact || {};
  const hidden = resume.design?.hiddenSections || [];

  const parts = [];
  const name = clean(c.fullName);
  const jobTitle = clean(c.title);
  const contactParts = [c.location, c.phone, c.email, c.linkedin, c.website]
    .map(clean)
    .filter(Boolean);

  if (!hidden.includes("contact")) {
    if (name) parts.push(`<h1>${esc(name)}</h1>`);
    if (jobTitle) parts.push(`<p class="jt">${esc(jobTitle)}</p>`);
    if (contactParts.length) parts.push(`<p class="ct">${esc(contactParts.join("  •  "))}</p>`);
  }

  const section = (title, body) =>
    `<h2>${esc(title)}</h2>${body}`;

  if (clean(resume.summary) && !hidden.includes("summary")) {
    parts.push(section("Summary", `<p>${esc(resume.summary).replace(/\n/g, "<br>")}</p>`));
  }

  const experience = filled(resume.experience);
  if (experience.length && !hidden.includes("experience")) {
    const items = experience
      .map((e) => {
        const head = [clean(e.role), clean(e.company)].filter(Boolean).join(" — ");
        const meta = [clean(e.location), formatRange(e.start, e.end, e.current)]
          .filter(Boolean)
          .join(" | ");
        const bullets = bulletLines(e.bullets)
          .map((b) => `<li>${esc(b)}</li>`)
          .join("");
        return `<div class="entry"><p class="head">${esc(head)}</p><p class="meta">${esc(meta)}</p>${bullets ? `<ul>${bullets}</ul>` : ""}</div>`;
      })
      .join("");
    parts.push(section("Work Experience", items));
  }

  const projects = filled(resume.projects);
  if (projects.length && !hidden.includes("projects")) {
    const items = projects
      .map((p) => {
        const head = [clean(p.name), clean(p.tech)].filter(Boolean).join(" — ");
        const meta = [clean(p.link), clean(p.date)].filter(Boolean).join(" | ");
        const bullets = bulletLines(p.description)
          .map((b) => `<li>${esc(b)}</li>`)
          .join("");
        return `<div class="entry"><p class="head">${esc(head)}</p><p class="meta">${esc(meta)}</p>${bullets ? `<ul>${bullets}</ul>` : ""}</div>`;
      })
      .join("");
    parts.push(section("Projects", items));
  }

  const volunteer = filled(resume.volunteer);
  if (volunteer.length && !hidden.includes("volunteer")) {
    const items = volunteer
      .map((e) => {
        const head = [clean(e.role), clean(e.organization)].filter(Boolean).join(" — ");
        const meta = [clean(e.location), formatRange(e.start, e.end, e.current)]
          .filter(Boolean)
          .join(" | ");
        const bullets = bulletLines(e.bullets)
          .map((b) => `<li>${esc(b)}</li>`)
          .join("");
        return `<div class="entry"><p class="head">${esc(head)}</p><p class="meta">${esc(meta)}</p>${bullets ? `<ul>${bullets}</ul>` : ""}</div>`;
      })
      .join("");
    parts.push(section("Volunteer Experience", items));
  }

  const education = filled(resume.education);
  if (education.length && !hidden.includes("education")) {
    const items = education
      .map((e) => {
        const head = [clean(e.degree), clean(e.school)].filter(Boolean).join(" — ");
        const meta = [clean(e.location), formatRange(e.start, e.end, false)]
          .filter(Boolean)
          .join(" | ");
        const details = clean(e.details)
          ? `<p class="details">${esc(e.details).replace(/\n/g, "<br>")}</p>`
          : "";
        return `<div class="entry"><p class="head">${esc(head)}</p><p class="meta">${esc(meta)}</p>${details}</div>`;
      })
      .join("");
    parts.push(section("Education", items));
  }

  const skills = skillTags(resume.skills);
  if (skills.length && !hidden.includes("skills")) {
    parts.push(section("Skills", `<p>${esc(skills.join(", "))}</p>`));
  }

  const languages = filled(resume.languages);
  if (languages.length && !hidden.includes("languages")) {
    const list = languages
      .map((l) => {
        const n = clean(l.name);
        const p = clean(l.proficiency);
        const cefr = cefrSummary(l);
        const base = p ? `${n} — ${p}` : n;
        return cefr ? `${base} (${cefr})` : base;
      })
      .filter(Boolean)
      .join(", ");
    parts.push(section("Languages", `<p>${esc(list)}</p>`));
  }

  const certifications = filled(resume.certifications);
  if (certifications.length && !hidden.includes("certifications")) {
    const items = certifications
      .map((e) => {
        const tail = [clean(e.issuer), clean(e.year)].filter(Boolean).join(" | ");
        return `<div class="entry"><p class="head">${esc(clean(e.name))}</p><p class="meta">${esc(tail)}</p></div>`;
      })
      .join("");
    parts.push(section("Certifications", items));
  }

  const awards = filled(resume.awards);
  if (awards.length && !hidden.includes("awards")) {
    const items = awards
      .map((e) => {
        const tail = [clean(e.issuer), clean(e.year)].filter(Boolean).join(" | ");
        return `<div class="entry"><p class="head">${esc(clean(e.name))}</p><p class="meta">${esc(tail)}</p></div>`;
      })
      .join("");
    parts.push(section("Awards &amp; Honors", items));
  }

  const customSections = hidden.includes("custom") ? [] : resume.customSections || [];
  customSections.forEach((s) => {
    const entries = filled(s.entries);
    if (!clean(s.title) || entries.length === 0) return;
    const items = entries
      .map((e) => {
        const meta = [clean(e.subheading), clean(e.date)]
          .filter(Boolean)
          .join(" | ");
        const bullets = bulletLines(e.description)
          .map((b) => `<li>${esc(b)}</li>`)
          .join("");
        return `<div class="entry"><p class="head">${esc(clean(e.heading))}</p><p class="meta">${esc(meta)}</p>${bullets ? `<ul>${bullets}</ul>` : ""}</div>`;
      })
      .join("");
    parts.push(section(clean(s.title), items));
  });

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>${esc(name || "Resume")}</title>
<style>
  @page { size: A4; margin: 15mm; }
  body { font-family: Arial, "Helvetica Neue", Helvetica, sans-serif; color: #111; background: #fff; margin: 0; padding: 15mm; font-size: 11pt; line-height: 1.45; }
  h1 { font-size: 20pt; margin: 0; }
  .jt { font-size: 12pt; font-weight: 600; margin: 2px 0 0; }
  .ct { font-size: 10pt; margin: 6px 0 0; }
  h2 { font-size: 12pt; margin: 18px 0 4px; border-bottom: 1px solid #111; padding-bottom: 2px; }
  .entry { margin-top: 10px; }
  .head { font-weight: bold; margin: 0; }
  .meta { font-size: 10pt; margin: 1px 0 0; color: #333; }
  ul { margin: 4px 0 0 1.25em; padding: 0; }
  li { margin-bottom: 2px; }
  .details { margin: 3px 0 0; }
</style>
</head>
<body>
${parts.join("\n")}
</body>
</html>
`;
}
