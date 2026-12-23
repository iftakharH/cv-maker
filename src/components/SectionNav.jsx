import { useEffect, useState } from "react";
import { computeLevels } from "../utils/sectionLevel.js";

const SECTIONS = [
  { key: "contact", num: "01", label: "Contact", accent: 0 },
  { key: "summary", num: "02", label: "Summary", accent: 1 },
  { key: "experience", num: "03", label: "Experience", accent: 2 },
  { key: "projects", num: "04", label: "Projects", accent: 3 },
  { key: "volunteer", num: "05", label: "Volunteer", accent: 4 },
  { key: "education", num: "06", label: "Education", accent: 0 },
  { key: "skills", num: "07", label: "Skills", accent: 1 },
  { key: "languages", num: "08", label: "Languages", accent: 2 },
  { key: "certifications", num: "09", label: "Certifications", accent: 3 },
  { key: "awards", num: "10", label: "Awards", accent: 4 },
  { key: "custom", num: "11", label: "Custom", accent: 0 },
];

/**
 * Sticky chip rail above the form: jump to any plate, see each
 * section's completeness (solid / half / empty) and hidden state
 * at a glance. Tracks the section currently in view as you scroll.
 */
export default function SectionNav({ resume }) {
  const levels = computeLevels(resume);
  const hidden = new Set((resume.design || {}).hiddenSections || []);
  const [active, setActive] = useState(null);

  useEffect(() => {
    const plates = SECTIONS.map((section) =>
      document.getElementById(`plate-${section.key}`)
    ).filter(Boolean);
    if (plates.length === 0 || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const first = plates.find((plate) => visible.get(plate.id));
        setActive(first ? first.id.replace("plate-", "") : null);
      },
      { rootMargin: "-130px 0px -55% 0px", threshold: 0 }
    );
    plates.forEach((plate) => observer.observe(plate));
    return () => observer.disconnect();
  }, []);

  const jump = (key) => {
    const el = document.getElementById(`plate-${key}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="section-nav no-print" aria-label="Resume sections">
      {SECTIONS.map((section) => {
        const level = levels[section.key] || "empty";
        const isHidden = hidden.has(section.key);
        return (
          <button
            key={section.key}
            type="button"
            data-accent={section.accent}
            className={`nav-chip ${active === section.key ? "active" : ""} ${isHidden ? "is-hidden" : ""}`}
            onClick={() => jump(section.key)}
            title={
              isHidden
                ? `${section.num} ${section.label} — hidden from the resume`
                : `${section.num} ${section.label} — ${level}`
            }
          >
            <span className="nav-num">{section.num}</span>
            <span className="nav-label">{section.label}</span>
            <span className={`nav-state ${level}`} aria-hidden="true" />
          </button>
        );
      })}
    </nav>
  );
}
