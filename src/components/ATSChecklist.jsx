import { atsScore } from "../utils/atsScore.js";
import Icon from "./Icon.jsx";

/**
 * ATS readiness panel: live score with the shared meter, a single
 * next-best-step nudge that jumps to the right field, and a checklist
 * marked with clean check squares.
 */
export default function ATSChecklist({ resume, onGo }) {
  const hiddenSections = (resume.design || {}).hiddenSections || [];
  const { checks, passed, total, pct, complete } = atsScore(resume, hiddenSections);
  const next = checks.find((check) => !check.ok);

  return (
    <section className="slip">
      <div className="slip-head">
        <h2 className="slip-title">ATS readiness</h2>
        <span className={`slip-score ${complete ? "is-ready" : ""}`}>
          {passed}/{total}
          <em>{complete ? "Ready" : "checks"}</em>
        </span>
      </div>

      <div className="meter" role="presentation">
        <i style={{ width: `${pct}%` }} />
      </div>

      {next && onGo && (
        <div className="nudge">
          <div className="nudge-copy">
            <span className="nudge-label">Next best step</span>
            <p className="nudge-text">{next.text}</p>
          </div>
          <button
            type="button"
            className="nudge-btn"
            onClick={() => onGo(next.section)}
          >
            Go to section
            <Icon name="down" size={12} className="nudge-arrow" />
          </button>
        </div>
      )}

      <ul className="chk-list">
        {checks.map((check) => (
          <li key={check.text} className={`chk ${check.ok ? "pass" : ""}`}>
            <span
              className={`chk-mark ${check.ok ? "on" : ""}`}
              aria-hidden="true"
            >
              {check.ok ? <Icon name="check" size={11} /> : null}
            </span>
            <span>{check.text}</span>
          </li>
        ))}
        <li className="chk pass">
          <span className="chk-mark on" aria-hidden="true">
            <Icon name="check" size={11} />
          </span>
          <span>
            Single-column layout, standard fonts, standard section headers, no
            images or tables — enforced by every template
          </span>
        </li>
      </ul>

      <p className="slip-note">
        {complete
          ? "Ready to export — download the PDF, or copy the plain text when a form asks you to paste."
          : "Complete the open items to raise your score. Templates and export stay ATS-safe either way."}
      </p>
    </section>
  );
}
