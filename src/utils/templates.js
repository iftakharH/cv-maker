/**
 * Template registry. Every template stays ATS-parseable:
 * single column, standard fonts, real text.
 * - group "standard": universal CV conventions
 * - group "europass": the Europass structure (Curriculum Vitae title,
 *   Personal Information block, date-first entries, official section names)
 * `tone` is a UI-only accent colour used by the landing specimen cards.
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
    tone: "#000000",
  },
  {
    id: "minimal",
    group: "standard",
    name: "Minimal",
    blurb: "Airy spacing, hairline rules",
    accentRoles: ["rule"],
    tone: "#6B4A16",
  },
  {
    id: "modern",
    group: "standard",
    name: "Modern",
    blurb: "Accent name and headers",
    accentRoles: ["name", "headers"],
    tone: "#1F3A5F",
  },
  {
    id: "bold",
    group: "standard",
    name: "Bold",
    blurb: "Heavy headline, thick accent rules",
    accentRoles: ["rule", "headers"],
    tone: "#7B1E1E",
  },
  {
    id: "elegant",
    group: "standard",
    name: "Elegant",
    blurb: "Serif, letterspaced caps",
    accentRoles: ["rule"],
    tone: "#7B1E1E",
  },
  {
    id: "executive",
    group: "standard",
    name: "Executive",
    blurb: "Centered serif, formal and stately",
    accentRoles: ["rule"],
    tone: "#1F3A5F",
  },
  {
    id: "compact",
    group: "standard",
    name: "Compact",
    blurb: "Dense, senior-level",
    accentRoles: ["rule"],
    tone: "#1E4D3B",
  },
  {
    id: "latex",
    group: "standard",
    name: "LaTeX",
    blurb: "Computer Modern academic look",
    accentRoles: ["rule"],
    tone: "#000000",
  },
  {
    id: "europass",
    group: "europass",
    name: "Europass",
    blurb: "EU-standard structure",
    accentRoles: [],
    entryLayout: "europass",
    tone: "#000000",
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
