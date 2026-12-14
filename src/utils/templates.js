/**
 * Template registry. Every template stays ATS-parseable:
 * single column, standard fonts, real text.
 * - group "standard": universal CV conventions
 * - group "europass": the Europass structure (Curriculum Vitae title,
 *   Personal Information block, date-first entries, official section names)
 */
export const TEMPLATE_GROUPS = [
  { id: "standard", label: "Standard" },
  { id: "europass", label: "Europass" },
];

export const TEMPLATES = [
  {
    id: "classic",
    group: "standard",
    name: "Classic",
    blurb: "The timeless standard",
    accentRoles: ["rule"],
  },
  {
    id: "modern",
    group: "standard",
    name: "Modern",
    blurb: "Accent name and headers",
    accentRoles: ["name", "headers"],
  },
  {
    id: "elegant",
    group: "standard",
    name: "Elegant",
    blurb: "Serif, letterspaced caps",
    accentRoles: ["rule"],
  },
  {
    id: "compact",
    group: "standard",
    name: "Compact",
    blurb: "Dense, senior-level",
    accentRoles: ["rule"],
  },
  {
    id: "latex",
    group: "standard",
    name: "LaTeX",
    blurb: "Computer Modern academic look",
    accentRoles: ["rule"],
  },
  {
    id: "europass",
    group: "europass",
    name: "Europass",
    blurb: "EU-standard structure",
    accentRoles: [],
    entryLayout: "europass",
    headers: {
      summary: "About You",
      experience: "Work Experience",
      education: "Education and Training",
      skills: "Digital Skills",
      languages: "Language Skills",
      certifications: "Certificates",
    },
  },
];

export const templateById = (id) =>
  TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];

export const DEFAULT_TEMPLATE = "classic";
