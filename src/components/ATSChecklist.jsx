import { atsScore } from "../utils/atsScore.js";
import Icon from "./Icon.jsx";

/**
 * The ATS inspection slip: live readiness with the shared score,
 * pass/todo marked by solid and hatched fills (drawn, not glyphs).
 * Highlights the single next best action with a jump button.
 */
export default function ATSChecklist({ resume, onGo }) {
  const hiddenSections = (resume.design || {}).hiddenSections || [];
  const { checks, passed, total, pct, complete } = atsScore(resume, hiddenSections);
  const next = checks.find((check) => !check.ok);

  return (
    <section className="slip">
      <div className="slip-head">
        <h2 className="slip-title">ATS READINESS</h2>
        <span className="slip-score">
          {passed}/{total}
        </span>
      </div>

      <div className="meter" style={{ marginTop: 12 }}>
        <i style={{ width: `${pct}%` }} />
      </div>

      {next && onGo && (
        <div className="nudge">
          <span className="nudge-label">NEXT BEST STEP</span>
          <p className="nudge-text">{next.text}</p>
          <button
            type="button"
            className="addbtn nudge-btn"
            onClick={() => onGo(next.section)}
          >
            Go to section
            <Icon name="down" size={12} className="nudge-arrow" />
          </button>
        </div>
      )}

      <ul className="chk-list" style={{ listStyle: "none", margin: 0, padding: 0 }}>
        {checks.map((check) => (
          <li
            key={check.text}
            className={`chk ${check.ok ? "pass" : ""}`}
          >
            <span
              className={`fx ${check.ok ? "fx-solid" : "fx-hatch"}`}
              aria-hidden="true"
            />
            <span>{check.text}</span>
          </li>
        ))}
        <li className="chk pass">
          <span className="fx fx-solid" aria-hidden="true" />
          <span>
            Single-column layout, standard fonts, standard section headers, no
            images or tables — enforced by every template
          </span>
        </li>
      </ul>

      <p className="slip-note">
        {complete
          ? "Ready to export — download the PDF, or copy the plain text when a form asks you to paste."
          : "Fill the hatched items to raise your score. Templates and export stay ATS-safe either way."}
      </p>
    </section>
  );
}
