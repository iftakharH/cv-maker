const makeId = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

/**
 * A complete, realistic one-page example resume with common English
 * names. Sized to fit a single A4 sheet on the default template.
 */
export default function sampleResume() {
  return {
    contact: {
      fullName: "Jane Doe",
      title: "Senior Product Designer",
      email: "jane.doe@email.com",
      phone: "+1 415 555 0199",
      location: "San Francisco, CA",
      linkedin: "linkedin.com/in/janedoe",
      website: "janedoe.design",
    },
    summary:
      "Product designer with 7 years of experience shipping data-heavy B2B tools.",
    skills:
      "Figma, Design Systems, Prototyping, User Research, HTML/CSS, Accessibility",
    experience: [
      {
        id: makeId(),
        role: "Senior Product Designer",
        company: "Acme Corp",
        location: "San Francisco, CA",
        start: "Mar 2022",
        end: "",
        current: true,
        bullets:
          "Redesigned the analytics suite; weekly active usage up 34%.\nBuilt the company design system used by 40+ engineers.",
      },
      {
        id: makeId(),
        role: "Product Designer",
        company: "Brightline Studio",
        location: "Oakland, CA",
        start: "Jun 2019",
        end: "Feb 2022",
        current: false,
        bullets:
          "Shipped an onboarding flow now completing at 81%.\nRan the company's first usability benchmark.",
      },
    ],
    projects: [
      {
        id: makeId(),
        name: "Atlas — open-source chart kit",
        tech: "React, D3, TypeScript",
        link: "github.com/janedoe/atlas",
        date: "",
        description: "",
      },
    ],
    volunteer: [],
    education: [
      {
        id: makeId(),
        degree: "BA Interaction Design",
        school: "University of Michigan",
        location: "Ann Arbor, MI",
        start: "2015",
        end: "2019",
        details: "",
      },
    ],
    languages: [
      { id: makeId(), name: "English", proficiency: "Native" },
      {
        id: makeId(),
        name: "Spanish",
        proficiency: "Professional (C1)",
        listening: "B2",
        reading: "C1",
        spokenInteraction: "B2",
        spokenProduction: "B2",
        writing: "C1",
      },
    ],
    certifications: [],
    awards: [],
    customSections: [],
    design: { template: "classic", accent: "#000000", hiddenSections: [] },
  };
}
