import { useId } from "react";
import SectionEditor from "./SectionEditor.jsx";
import CustomSectionsEditor from "./CustomSectionsEditor.jsx";
import Icon from "./Icon.jsx";
import { computeLevels } from "../utils/sectionLevel.js";
import { CEFR_LEVELS } from "../utils/europass.js";

const EXPERIENCE_FIELDS = [
  { name: "role", label: "Job Title", placeholder: "Software Engineer", span: 2 },
  { name: "company", label: "Company", placeholder: "Acme Corp", span: 1 },
  { name: "location", label: "Location", placeholder: "Berlin, Germany", span: 1 },
  { name: "start", label: "Start Date", placeholder: "Jan 2022", span: 1 },
  { name: "end", label: "End Date", placeholder: "Mar 2024", span: 1 },
  { name: "current", label: "I currently work here", type: "checkbox", span: 2 },
  {
    name: "bullets",
    label: "Key Achievements (one bullet per line)",
    type: "textarea",
    placeholder: "Built and shipped a checkout flow used by 40k users\nCut page load time by 35%",
    span: 2,
  },
];

const PROJECT_FIELDS = [
  {
    name: "name",
    label: "Project Name",
    placeholder: "Customer analytics platform",
    span: 2,
  },
  {
    name: "tech",
    label: "Role / Tech Stack",
    placeholder: "React, Node.js, PostgreSQL",
    span: 2,
  },
  { name: "link", label: "Link (optional)", placeholder: "github.com/you/project", span: 1 },
  { name: "date", label: "Date", placeholder: "2024", span: 1 },
  {
    name: "description",
    label: "Highlights (one bullet per line)",
    type: "textarea",
    placeholder: "Built a dashboard used by 2,000+ monthly users\nReduced report generation time by 60%",
    span: 2,
  },
];

const VOLUNTEER_FIELDS = [
  { name: "role", label: "Role", placeholder: "Volunteer Coordinator", span: 2 },
  {
    name: "organization",
    label: "Organization",
    placeholder: "Community Food Bank",
    span: 1,
  },
  { name: "location", label: "Location", placeholder: "Berlin, Germany", span: 1 },
  { name: "start", label: "Start Date", placeholder: "Jan 2022", span: 1 },
  { name: "end", label: "End Date", placeholder: "Present", span: 1 },
  {
    name: "current",
    label: "I currently volunteer here",
    type: "checkbox",
    span: 2,
  },
  {
    name: "bullets",
    label: "Key Contributions (one bullet per line)",
    type: "textarea",
    placeholder: "Organized weekly food distribution for 300 families\nTrained and scheduled a team of 20 volunteers",
    span: 2,
  },
];

const EDUCATION_FIELDS = [
  {
    name: "degree",
    label: "Degree / Certificate",
    placeholder: "BSc Computer Science",
    span: 2,
  },
  {
    name: "school",
    label: "School / University",
    placeholder: "University of Amsterdam",
    span: 1,
  },
  { name: "location", label: "Location", placeholder: "Amsterdam, NL", span: 1 },
  { name: "start", label: "Start", placeholder: "2015", span: 1 },
  { name: "end", label: "End", placeholder: "2019", span: 1 },
  {
    name: "details",
    label: "Details (optional)",
    placeholder: "GPA, honours, relevant coursework…",
    span: 2,
  },
];

const LANGUAGE_FIELDS = [
  { name: "name", label: "Language", placeholder: "English", span: 1 },
  {
    name: "proficiency",
    label: "Proficiency",
    placeholder: "Native / C2 / Professional",
    span: 1,
  },
];

const LANGUAGE_CEFR_FIELDS = [
  { name: "listening", label: "Listening (CEFR)", type: "select", options: CEFR_LEVELS, span: 1 },
  { name: "reading", label: "Reading (CEFR)", type: "select", options: CEFR_LEVELS, span: 1 },
  {
    name: "spokenInteraction",
    label: "Spoken interaction (CEFR)",
    type: "select",
    options: CEFR_LEVELS,
    span: 1,
  },
  {
    name: "spokenProduction",
    label: "Spoken production (CEFR)",
    type: "select",
    options: CEFR_LEVELS,
    span: 1,
  },
  { name: "writing", label: "Writing (CEFR)", type: "select", options: CEFR_LEVELS, span: 1 },
];

const CERTIFICATION_FIELDS = [
  {
    name: "name",
    label: "Certification",
    placeholder: "AWS Certified Solutions Architect",
    span: 2,
  },
  {
    name: "issuer",
    label: "Issuing Organization",
    placeholder: "Amazon Web Services",
    span: 1,
  },
  { name: "year", label: "Year", placeholder: "2024", span: 1 },
];

const AWARD_FIELDS = [
  {
    name: "name",
    label: "Award / Honor",
    placeholder: "Employee of the Year",
    span: 2,
  },
  { name: "issuer", label: "Issuer", placeholder: "Acme Corp", span: 1 },
  { name: "year", label: "Year", placeholder: "2024", span: 1 },
];

const createExperience = () => ({ ...blankEntry(), role: "", company: "", location: "", start: "", end: "", current: false, bullets: "" });
const createProject = () => ({ ...blankEntry(), name: "", tech: "", link: "", date: "", description: "" });
const createVolunteer = () => ({ ...blankEntry(), role: "", organization: "", location: "", start: "", end: "", current: false, bullets: "" });
const createEducation = () => ({ ...blankEntry(), degree: "", school: "", location: "", start: "", end: "", details: "" });
const createLanguage = () => ({
  ...blankEntry(),
  name: "",
  proficiency: "",
  listening: "",
  reading: "",
  spokenInteraction: "",
  spokenProduction: "",
  writing: "",
});
const createCertification = () => ({ ...blankEntry(), name: "", issuer: "", year: "" });
const createAward = () => ({ ...blankEntry(), name: "", issuer: "", year: "" });

function blankEntry() {
  return {
    id: typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
  };
}

function Plate({ sectionKey, num, accent, title, hint, level, hidden, onToggleHidden, children }) {
  return (
    <section
      id={`plate-${sectionKey}`}
      className={`plate ${level !== "empty" ? "has-data" : ""} ${hidden ? "is-hidden" : ""}`}
      data-accent={accent}
      style={hidden ? { opacity: 0.65 } : undefined}
    >
      <div className="phead">
        <span className="pnum">{num}</span>
        <h2 className="ptitle">{title}</h2>
        <button
          type="button"
          onClick={onToggleHidden}
          className={`eyebtn no-print ${hidden ? "hidden-sec" : ""}`}
          title={hidden ? "Section is hidden from the resume — click to show it" : "Show this section on the resume"}
          aria-label={hidden ? `Show ${title} section on the resume` : `Hide ${title} section from the resume`}
          aria-pressed={hidden}
        >
          <Icon name="eyeOpen" className="eye-open" size={14} />
          <Icon name="eyeClosed" className="eye-closed" size={14} />
        </button>
        <span className="pstate">
          <span
            key={level}
            className={`stamp ${level === "complete" ? "complete just" : level === "partial" ? "partial" : ""}`}
          >
            {level.toUpperCase()}
          </span>
          <span
            className={`fx ${
              level === "complete"
                ? "fx-solid"
                : level === "partial"
                  ? "fx-hatch"
                  : "fx-dot"
            }`}
          />
        </span>
      </div>
      {hint && <p className="phint">{hint}</p>}
      {children}
    </section>
  );
}

function TextField({ label, value, onChange, placeholder }) {
  const id = useId();
  return (
    <div className="fld">
      <label htmlFor={id}>{label}</label>
      <input
        id={id}
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="inp"
      />
    </div>
  );
}

export default function ResumeForm({ resume, onChange }) {
  const contact = resume.contact || {};
  const design = resume.design || { hiddenSections: [] };
  const hidden = new Set(design.hiddenSections || []);
  const isEuropass = design.template === "europass";
  const hint = (standard, europass) =>
    isEuropass && europass ? `${standard} ${europass}` : standard;
  const levels = computeLevels(resume, hidden);
  const summaryId = useId();

  const setField = (patch) => onChange({ ...resume, ...patch });
  const setContactField = (name, value) =>
    onChange({ ...resume, contact: { ...contact, [name]: value } });

  const toggleHidden = (key) => {
    const next = new Set(design.hiddenSections || []);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    setField({ design: { ...design, hiddenSections: [...next] } });
  };

  const skillTags = String(resume.skills || "")
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);

  const languageFields = isEuropass
    ? [...LANGUAGE_FIELDS, ...LANGUAGE_CEFR_FIELDS]
    : LANGUAGE_FIELDS;

  return (
    <div className="plates">
      <Plate sectionKey="contact" num="01" accent="0" title="Contact Info" level={levels.contact}
        hidden={hidden.has("contact")} onToggleHidden={() => toggleHidden("contact")}
        hint="Name, email and phone are what ATS parsers scan first.">
        <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
          <TextField label="Full Name" value={contact.fullName || ""}
            onChange={(e) => setContactField("fullName", e.target.value)}
            placeholder="Jane Doe" />
          <TextField label="Professional Title" value={contact.title || ""}
            onChange={(e) => setContactField("title", e.target.value)}
            placeholder="Senior Software Engineer" />
          <TextField label="Email" value={contact.email || ""}
            onChange={(e) => setContactField("email", e.target.value)}
            placeholder="jane.doe@email.com" />
          <TextField label="Phone" value={contact.phone || ""}
            onChange={(e) => setContactField("phone", e.target.value)}
            placeholder="+1 415 555 0199" />
          <TextField label="Location" value={contact.location || ""}
            onChange={(e) => setContactField("location", e.target.value)}
            placeholder="San Francisco, CA" />
          <TextField label="LinkedIn (optional)" value={contact.linkedin || ""}
            onChange={(e) => setContactField("linkedin", e.target.value)}
            placeholder="linkedin.com/in/janedoe" />
          <TextField label="Website / Portfolio (optional)" value={contact.website || ""}
            onChange={(e) => setContactField("website", e.target.value)}
            placeholder="janedoe.dev" />
        </div>
      </Plate>

      <Plate sectionKey="summary" num="02" accent="1" title="Summary" level={levels.summary}
        hidden={hidden.has("summary")} onToggleHidden={() => toggleHidden("summary")}
        hint={hint(
          "2–3 sentences: who you are, your strongest skills, what you're aiming for.",
          "Europass prints this under “About You”."
        )}>
        <textarea
          id={summaryId}
          rows={4}
          value={String(resume.summary || "")}
          onChange={(e) => setField({ summary: e.target.value })}
          placeholder="Software engineer with 6 years of experience building web applications. Specialised in React and Node.js, with a track record of shipping reliable products at scale."
          aria-label="Professional summary"
          className="inp"
        />
      </Plate>

      <Plate sectionKey="experience" num="03" accent="2" title="Work Experience" level={levels.experience}
        hidden={hidden.has("experience")} onToggleHidden={() => toggleHidden("experience")}
        hint={hint(
          "Most recent job first. Dates like “Mar 2022” parse best — start each bullet with an action verb.",
          "Europass prints dates as MM/YYYY — “Mar 2022” converts automatically, or type 03/2022."
        )}>
        <SectionEditor
          itemLabel="Position"
          entries={resume.experience || []}
          fields={EXPERIENCE_FIELDS}
          entryTitle={(e) =>
            [e.role, e.company].filter((v) => String(v || "").trim()).join(" — ")
          }
          createEntry={createExperience}
          onChange={(list) => setField({ experience: list })}
          emptyHint="Add your most recent job: title, company, dates, and 2–4 achievement bullets with real numbers where you have them."
        />
      </Plate>

      <Plate sectionKey="projects" num="04" accent="3" title="Projects" level={levels.projects}
        hidden={hidden.has("projects")} onToggleHidden={() => toggleHidden("projects")}
        hint="Side projects, portfolios, research — anything that proves the skills in practice.">
        <SectionEditor
          itemLabel="Project"
          entries={resume.projects || []}
          fields={PROJECT_FIELDS}
          entryTitle={(e) => String(e.name || "").trim()}
          createEntry={createProject}
          onChange={(list) => setField({ projects: list })}
          emptyHint="Especially valuable for engineers, designers and career-switchers: one strong project with a link beats a paragraph of claims."
        />
      </Plate>

      <Plate sectionKey="volunteer" num="05" accent="0" title="Volunteer Experience" level={levels.volunteer}
        hidden={hidden.has("volunteer")} onToggleHidden={() => toggleHidden("volunteer")}
        hint="Community, nonprofit, or association work — same structure as a job.">
        <SectionEditor
          itemLabel="Volunteer Role"
          entries={resume.volunteer || []}
          fields={VOLUNTEER_FIELDS}
          entryTitle={(e) =>
            [e.role, e.organization]
              .filter((v) => String(v || "").trim())
              .join(" — ")
          }
          createEntry={createVolunteer}
          onChange={(list) => setField({ volunteer: list })}
          emptyHint="Optional, but it shows initiative and values — worth adding if it is real."
        />
      </Plate>

      <Plate sectionKey="education" num="06" accent="1" title="Education" level={levels.education}
        hidden={hidden.has("education")} onToggleHidden={() => toggleHidden("education")}
        hint={hint(
          "Most recent or highest first. Honours and coursework go in Details.",
          "Europass prints dates as MM/YYYY — “Sep 2015” converts automatically."
        )}>
        <SectionEditor
          itemLabel="Education"
          entries={resume.education || []}
          fields={EDUCATION_FIELDS}
          entryTitle={(e) => String(e.degree || "").trim()}
          createEntry={createEducation}
          onChange={(list) => setField({ education: list })}
          emptyHint="Degree or certificate, school, years — recent graduates can lead with this section."
        />
      </Plate>

      <Plate sectionKey="skills" num="07" accent="2" title="Skills" level={levels.skills}
        hidden={hidden.has("skills")} onToggleHidden={() => toggleHidden("skills")}
        hint={hint(
          "Comma-separated. These become one clean, parseable line.",
          "Europass prints these under “Digital Skills” — tools, software and platforms."
        )}>
        <input
          type="text"
          value={String(resume.skills || "")}
          onChange={(e) => setField({ skills: e.target.value })}
          placeholder="JavaScript, React, SQL, Project Management, Agile"
          aria-label="Skills, comma separated"
          className="inp"
        />
        {skillTags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {skillTags.map((tag, i) => (
              <span key={`${tag}-${i}`} className="chip">
                {tag}
              </span>
            ))}
          </div>
        )}
      </Plate>

      <Plate sectionKey="languages" num="08" accent="3" title="Languages" level={levels.languages}
        hidden={hidden.has("languages")} onToggleHidden={() => toggleHidden("languages")}
        hint={hint(
          "Language plus honest proficiency — recruiters and ATS both read this block.",
          "Europass prints the first language as Mother tongue(s) and a CEFR self-assessment grid (A1–C2) for the rest."
        )}>
        <SectionEditor
          itemLabel="Language"
          orderHint=""
          entries={resume.languages || []}
          fields={languageFields}
          entryTitle={(e) => String(e.name || "").trim()}
          createEntry={createLanguage}
          onChange={(list) => setField({ languages: list })}
          emptyHint="Skip if you only speak one language — an empty section never prints."
        />
      </Plate>

      <Plate sectionKey="certifications" num="09" accent="0" title="Certifications" level={levels.certifications}
        hidden={hidden.has("certifications")} onToggleHidden={() => toggleHidden("certifications")}
        hint="Licences and certificates with issuer and year.">
        <SectionEditor
          itemLabel="Certification"
          orderHint=""
          entries={resume.certifications || []}
          fields={CERTIFICATION_FIELDS}
          entryTitle={(e) => String(e.name || "").trim()}
          createEntry={createCertification}
          onChange={(list) => setField({ certifications: list })}
          emptyHint="Optional — leave empty and the section never appears on the resume."
        />
      </Plate>

      <Plate sectionKey="awards" num="10" accent="1" title="Awards & Honors" level={levels.awards}
        hidden={hidden.has("awards")} onToggleHidden={() => toggleHidden("awards")}
        hint="Recognition, scholarships, competition results.">
        <SectionEditor
          itemLabel="Award"
          orderHint=""
          entries={resume.awards || []}
          fields={AWARD_FIELDS}
          entryTitle={(e) => String(e.name || "").trim()}
          createEntry={createAward}
          onChange={(list) => setField({ awards: list })}
          emptyHint="Optional — include only awards a hiring manager can verify or care about."
        />
      </Plate>

      <Plate sectionKey="custom" num="11" accent="2" title="Custom Sections" level={levels.custom}
        hidden={hidden.has("custom")} onToggleHidden={() => toggleHidden("custom")}
        hint="Anything your field expects that has no plate above.">
        <CustomSectionsEditor
          sections={resume.customSections || []}
          onChange={(list) => setField({ customSections: list })}
        />
      </Plate>
    </div>
  );
}
