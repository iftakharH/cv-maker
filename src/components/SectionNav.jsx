import { useEffect, useRef, useState } from "react";
import { computeLevels } from "../utils/sectionLevel.js";

const SECTIONS = [
  { key: "contact", num: "01", label: "Contact", accent: 0 },
  { key: "summary", num: "02", label: "Summary", accent: 1 },
  { key: "experience", num: "03", label: "Experience", accent: 2 },
  { key: "projects", num: "04", label: "Projects", accent: 3 },
  { key: "volunteer", num: "05", label: "Volunteer", accent: 0 },
  { key: "education", num: "06", label: "Education", accent: 1 },
  { key: "skills", num: "07", label: "Skills", accent: 2 },
  { key: "languages", num: "08", label: "Languages", accent: 3 },
  { key: "certifications", num: "09", label: "Certifications", accent: 0 },
  { key: "awards", num: "10", label: "Awards", accent: 1 },
  { key: "custom", num: "11", label: "Custom", accent: 2 },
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
  const navRef = useRef(null);

  /* Publish the rail height so plates get the right scroll-margin-top */
  useEffect(() => {
    const el = navRef.current;
    if (!el || typeof ResizeObserver === "undefined") return undefined;
    const apply = () => {
      document.documentElement.style.setProperty(
        "--nav-h",
        `${el.offsetHeight + 14}px`
      );
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const plates = SECTIONS.map((section) =>
      document.getElementById(`plate-${section.key}`)
    ).filter(Boolean);
    if (plates.length === 0 || typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const visible = new Map();
    const band = document.querySelector(".band");
    const topOffset =
      (band ? band.offsetHeight : 0) +
      (navRef.current ? navRef.current.offsetHeight : 0) +
      28;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
        const first = plates.find((plate) => visible.get(plate.id));
        setActive(first ? first.id.replace("plate-", "") : null);
      },
      { rootMargin: `-${topOffset}px 0px -55% 0px`, threshold: 0 }
    );
    plates.forEach((plate) => observer.observe(plate));
    return () => observer.disconnect();
  }, []);

  const jump = (key) => {
    const el = document.getElementById(`plate-${key}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav className="section-nav no-print" aria-label="Resume sections" ref={navRef}>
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
