import { useEffect, useRef, useState } from "react";
import { formatRange } from "../utils/exportPlainText.js";
import { epDate, epRange, cefrCells } from "../utils/europass.js";
import { templateById } from "../utils/templates.js";

const DASH = " — ";

const clean = (value) => (value == null ? "" : String(value).trim());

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

const hasContent = (entry) =>
  Object.entries(entry).some(
    ([key, value]) => key !== "id" && typeof value === "string" && value.trim() !== ""
  );

/**
 * Live-rendered, ATS-safe resume. Strictly single column, standard
 * fonts, plain • bullets, no images. The Europass template renders
 * the official structure: Curriculum Vitae title, Personal Information
 * block, date-first entries, and Europass section names.
 */
export default function ResumePreview({ resume }) {
  const design = resume.design || {
    template: "classic",
    accent: "#000000",
    hiddenSections: [],
  };
  const tpl = templateById(design.template);
  const isEuropass = tpl.entryLayout === "europass";
  const headers = { ...(tpl.headers || {}) };
  const hidden = new Set(design.hiddenSections || []);

  const c = resume.contact || {};
  const experience = hidden.has("experience")
    ? []
    : (resume.experience || []).filter(hasContent);
  const projects = hidden.has("projects")
    ? []
    : (resume.projects || []).filter(hasContent);
  const volunteer = hidden.has("volunteer")
    ? []
    : (resume.volunteer || []).filter(hasContent);
  const education = hidden.has("education")
    ? []
    : (resume.education || []).filter(hasContent);
  const languages = hidden.has("languages")
    ? []
    : (resume.languages || []).filter(hasContent);
  const certifications = hidden.has("certifications")
    ? []
    : (resume.certifications || []).filter(hasContent);
  const awards = hidden.has("awards") ? [] : (resume.awards || []).filter(hasContent);
  const customSections = hidden.has("custom")
    ? []
    : (resume.customSections || [])
        .map((section) => ({
          ...section,
          entries: (section.entries || []).filter(hasContent),
        }))
        .filter((section) => clean(section.title) && section.entries.length > 0);
  const skills = hidden.has("skills") ? [] : skillTags(resume.skills);
  const summary = hidden.has("summary") ? "" : clean(resume.summary);
  const contactHidden = hidden.has("contact");
  const name = contactHidden ? "" : clean(c.fullName);
  const jobTitle = contactHidden ? "" : clean(c.title);

  const contactFields = contactHidden
    ? []
    : [
        ["Address", c.location],
        ["Mobile", c.phone],
        ["E-mail", c.email],
        ["LinkedIn", c.linkedin],
        ["Website", c.website],
      ]
        .map(([label, value]) => [label, clean(value)])
        .filter(([, value]) => Boolean(value));
  const contactParts = contactFields.map(([, value]) => value);

  const isEmpty =
    !name &&
    !jobTitle &&
    contactParts.length === 0 &&
    !summary &&
    experience.length === 0 &&
    projects.length === 0 &&
    volunteer.length === 0 &&
    education.length === 0 &&
    skills.length === 0 &&
    languages.length === 0 &&
    certifications.length === 0 &&
    awards.length === 0 &&
    customSections.length === 0;

  const entryLine = (parts, separator) =>
    parts.map(clean).filter(Boolean).join(separator);

  const paperRef = useRef(null);
  const viewportRef = useRef(null);
  const [overflowPx, setOverflowPx] = useState(0);
  const [paperHeight, setPaperHeight] = useState(1123);
  const [fit, setFit] = useState({ scale: 1, offsetX: 0 });

  /* True A4 sheet: measure content height for the fit check and the
     wrapper height so the scaled preview never clips. */
  useEffect(() => {
    const el = paperRef.current;
    if (!el) return undefined;
    const A4_PX = (297 / 25.4) * 96;
    const measure = () => {
      const h = el.offsetHeight;
      const over = Math.max(0, Math.round(h - A4_PX));
      setOverflowPx((prev) => (prev === over ? prev : over));
      setPaperHeight((prev) => (prev === h ? prev : h));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Scale the 210mm sheet down to fit the preview column, proportionally. */
  useEffect(() => {
    const wrap = viewportRef.current;
    if (!wrap) return undefined;
    const A4_W = (210 / 25.4) * 96;
    const measure = () => {
      const w = wrap.clientWidth;
      if (!w) return;
      const scale = Math.min(1, w / A4_W);
      const offsetX = Math.max(0, (w - A4_W * scale) / 2);
      setFit((prev) =>
        Math.abs(prev.scale - scale) < 0.002 && Math.abs(prev.offsetX - offsetX) < 0.5
          ? prev
          : { scale, offsetX }
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  const overMm = Math.round(overflowPx / (96 / 25.4));

  return (
    <>
      <div
        className={`fit-pill no-print ${overflowPx > 0 ? "over" : "ok"}`}
        role="status"
        title="Live height check against one A4 page — matches the PDF export"
      >
        <i aria-hidden="true" />
        {overflowPx > 0
          ? `Over one A4 page by ${overMm} mm — trim a line or try Compact`
          : "Fits one A4 page"}
      </div>
      <div
        ref={viewportRef}
        className="proof-viewport"
        style={{ height: Math.ceil(paperHeight * fit.scale) }}
      >
        <div
          className="proof-scale"
          style={{ transform: `translateX(${fit.offsetX}px) scale(${fit.scale})` }}
        >
          <div
            ref={paperRef}
            className={`resume-paper tpl-${design.template} mx-auto w-full max-w-[210mm] min-h-[297mm] bg-white p-6 text-[13px] leading-relaxed sm:p-[15mm]`}
            style={{ "--accent": design.accent }}
          >
      {isEmpty && (
        <p className="no-print mb-6 rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-6 text-center text-sm text-gray-500">
          Start filling in the form — your resume preview will appear here.
        </p>
      )}

      {isEuropass ? (
        !contactHidden && (
          <>
            <p className="cv-title">Curriculum Vitae</p>
            <SectionTitle>Personal Information</SectionTitle>
            {(name || contactFields.length > 0) && (
              <div className="info-box">
                {name && <p className="cv-name">{name}</p>}
                {contactFields.map(([label, value]) => (
                  <p key={label} className="info-line">
                    <span className="info-label">{label}: </span>
                    {value}
                  </p>
                ))}
              </div>
            )}
            {jobTitle && <p className="cv-jobtitle">{jobTitle}</p>}
          </>
        )
      ) : (
        (name || jobTitle || contactParts.length > 0) && (
          <div className="resume-head">
            {name && <h1 className="resume-name text-[26px] font-bold leading-tight">{name}</h1>}
            {jobTitle && (
              <p className="resume-jobtitle mt-0.5 text-[15px] font-semibold">{jobTitle}</p>
            )}
            {contactParts.length > 0 && (
              <p className="resume-contact mt-1 text-[12px]">
                {contactParts.join("  •  ")}
              </p>
            )}
          </div>
        )
      )}

      {summary && (
        <>
          <SectionTitle>{headers.summary || "Summary"}</SectionTitle>
          <p className="mt-1.5 whitespace-pre-line">{summary}</p>
        </>
      )}

      {experience.length > 0 && (
        <>
          <SectionTitle>{headers.experience || "Work Experience"}</SectionTitle>
          {experience.map((e) =>
            isEuropass ? (
              <EntryBlock
                key={e.id}
                europass
                date={epRange(e.start, e.end, e.current)}
                head={clean(e.role)}
                sub={entryLine([e.company, e.location], ", ")}
                bullets={bulletLines(e.bullets)}
              />
            ) : (
              <EntryBlock
                key={e.id}
                head={entryLine([e.role, e.company], DASH)}
                meta={entryLine(
                  [e.location, formatRange(e.start, e.end, e.current)],
                  " | "
                )}
                bullets={bulletLines(e.bullets)}
              />
            )
          )}
        </>
      )}

      {projects.length > 0 && (
        <>
          <SectionTitle>Projects</SectionTitle>
          {projects.map((p) =>
            isEuropass ? (
              <EntryBlock
                key={p.id}
                europass
                date={epDate(p.date)}
                head={clean(p.name)}
                sub={entryLine([p.tech, p.link], ", ")}
                bullets={bulletLines(p.description)}
              />
            ) : (
              <EntryBlock
                key={p.id}
                head={entryLine([p.name, p.tech], DASH)}
                meta={entryLine([p.link, p.date], " | ")}
                bullets={bulletLines(p.description)}
              />
            )
          )}
        </>
      )}

      {volunteer.length > 0 && (
        <>
          <SectionTitle>Volunteer Experience</SectionTitle>
          {volunteer.map((e) =>
            isEuropass ? (
              <EntryBlock
                key={e.id}
                europass
                date={epRange(e.start, e.end, e.current)}
                head={clean(e.role)}
                sub={entryLine([e.organization, e.location], ", ")}
                bullets={bulletLines(e.bullets)}
              />
            ) : (
              <EntryBlock
                key={e.id}
                head={entryLine([e.role, e.organization], DASH)}
                meta={entryLine(
                  [e.location, formatRange(e.start, e.end, e.current)],
                  " | "
                )}
                bullets={bulletLines(e.bullets)}
              />
            )
          )}
        </>
      )}

      {education.length > 0 && (
        <>
          <SectionTitle>{headers.education || "Education"}</SectionTitle>
          {education.map((e) =>
            isEuropass ? (
              <EntryBlock
                key={e.id}
                europass
                date={epRange(e.start, e.end, false)}
                head={clean(e.degree)}
                sub={entryLine([e.school, e.location], ", ")}
                details={clean(e.details)}
              />
            ) : (
              <EntryBlock
                key={e.id}
                head={entryLine([e.degree, e.school], DASH)}
                meta={entryLine(
                  [e.location, formatRange(e.start, e.end, false)],
                  " | "
                )}
                details={clean(e.details)}
              />
            )
          )}
        </>
      )}

      {skills.length > 0 && (
        <>
          <SectionTitle>{headers.skills || "Skills"}</SectionTitle>
          <p className="mt-1.5">{skills.join(", ")}</p>
        </>
      )}

      {languages.length > 0 && (
        <>
          <SectionTitle>{headers.languages || "Languages"}</SectionTitle>
          {isEuropass ? (
            <div className="mt-1.5 ep-lang">
              <p>
                <span className="mother-tongue">Mother tongue(s): </span>
                {langHead(languages[0])}
              </p>
              {languages.length > 1 && (
                <>
                  <p className="ep-lang-sub">
                    <span className="mother-tongue">Other language(s):</span>
                  </p>
                  {languages.slice(1).map((language) => (
                    <EuropassLanguage key={language.id} language={language} />
                  ))}
                </>
              )}
            </div>
          ) : (
            <p className="mt-1.5">
              {languages
                .map((language) =>
                  [clean(language.name), clean(language.proficiency)]
                    .filter(Boolean)
                    .join(DASH)
                )
                .filter(Boolean)
                .join(", ")}
            </p>
          )}
        </>
      )}

      {certifications.length > 0 && (
        <>
          <SectionTitle>{headers.certifications || "Certifications"}</SectionTitle>
          {certifications.map((e) => (
            <div key={e.id} className="resume-entry-block mt-2">
              <p className="resume-entry-title font-semibold">{clean(e.name)}</p>
              <p className="text-[12px]">
                {[clean(e.issuer), clean(e.year)].filter(Boolean).join(" | ")}
              </p>
            </div>
          ))}
        </>
      )}

      {awards.length > 0 && (
        <>
          <SectionTitle>Awards &amp; Honors</SectionTitle>
          {awards.map((award) => (
            <div key={award.id} className="resume-entry-block mt-2">
              <p className="resume-entry-title font-semibold">{clean(award.name)}</p>
              <p className="text-[12px]">
                {[clean(award.issuer), clean(award.year)].filter(Boolean).join(" | ")}
              </p>
            </div>
          ))}
        </>
      )}

      {customSections.map((section) => (
        <div key={section.id}>
          <SectionTitle>{clean(section.title)}</SectionTitle>
          {section.entries.map((entry) =>
            isEuropass ? (
              <EntryBlock
                key={entry.id}
                europass
                date={epDate(entry.date)}
                head={clean(entry.heading)}
                sub={clean(entry.subheading)}
                bullets={bulletLines(entry.description)}
              />
            ) : (
              <EntryBlock
                key={entry.id}
                headBoldFirst
                head={entryLine([entry.heading], " ")}
                meta={entryLine([entry.subheading, entry.date], " | ")}
                bullets={bulletLines(entry.description)}
              />
            )
         )}
        </div>
      ))}
          </div>
        </div>
      </div>
    </>
  );
}

function SectionTitle({ children }) {
  return (
    <h2 className="resume-section-title mt-5 border-b border-black pb-0.5 text-[15px] font-bold">
      {children}
    </h2>
  );
}

function langHead(language) {
  return [clean(language.name), clean(language.proficiency)]
    .filter(Boolean)
    .join(DASH);
}

/** Europass language entry with its CEFR self-assessment grid. */
function EuropassLanguage({ language }) {
  const cells = cefrCells(language);
  return (
    <div className="ep-lang-row">
      <p className="ep-lang-name">{langHead(language)}</p>
      {cells.length > 0 && (
        <div
          className="ep-cefr"
          style={{ gridTemplateColumns: `repeat(${cells.length}, minmax(0, 1fr))` }}
        >
          {cells.map(([label, value]) => (
            <div key={label} className="ep-cefr-cell">
              <span className="ep-cefr-label">{label}</span>
              <span className="ep-cefr-value">{value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function EntryBlock({ europass, date, head, sub, meta, bullets, details, headBoldFirst }) {
  if (europass) {
    return (
      <div className="resume-entry-block mt-3">
        {date && <p className="entry-date">{date}</p>}
        {head && <p className="entry-head">{head}</p>}
        {sub && <p className="entry-sub">{sub}</p>}
        {bullets && bullets.length > 0 && (
          <ul className="mt-1">
            {bullets.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ul>
        )}
        {details && <p className="mt-0.5 whitespace-pre-line">{details}</p>}
      </div>
    );
  }
  return (
    <div className="resume-entry-block mt-3">
      {head && (
        <p className={`resume-entry-title ${headBoldFirst ? "font-semibold" : "font-semibold"}`}>
          {head}
        </p>
      )}
      {meta && <p className="text-[12px]">{meta}</p>}
      {date && <p className="text-[12px]">{date}</p>}
      {bullets && bullets.length > 0 && (
        <ul className="mt-1">
          {bullets.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      )}
      {details && <p className="mt-0.5 whitespace-pre-line">{details}</p>}
    </div>
  );
}
