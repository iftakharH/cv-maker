import { TEMPLATES, TEMPLATE_GROUPS } from "../utils/templates.js";

const ACCENTS = [
  { value: "#000000", name: "Black" },
  { value: "#1F3A5F", name: "Ink blue" },
  { value: "#7B1E1E", name: "Oxblood" },
  { value: "#1E4D3B", name: "Forest" },
  { value: "#6B4A16", name: "Umber" },
];

/**
 * Template and accent ink controls. Nine ATS-safe templates in two
 * families — Standard and Europass — shown as compact living thumbnails.
 */
export default function TemplatePicker({ design, onChange }) {
  const accentLocked = design.template === "europass";
  const accentName =
    ACCENTS.find((a) => a.value === design.accent)?.name || "Custom";
  const active = TEMPLATES.find((t) => t.id === design.template) || TEMPLATES[0];

  return (
    <div className="tpl-picker no-print">
      <div className="tpl-picker-head">
        <span className="tpl-label">Template</span>
        <span className="tpl-current">
          {active.name} — {active.blurb}
        </span>
      </div>
      <div className="tpl-tabs" role="group" aria-label="Resume template">
        {TEMPLATES.map((t) => {
          const on = design.template === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onChange({ template: t.id })}
              aria-pressed={on}
              title={
                t.id === "europass"
                  ? "Europass structure — About You, Work Experience, Education and Training, Digital Skills, Language Skills. For institutional submissions, the official europass.europa.eu portal is the reference."
                  : `${t.name} — ${t.blurb} (${(
                      TEMPLATE_GROUPS.find((g) => g.id === t.group) || {}
                    ).label || t.group})`
              }
              className={`tpl-tab ${on ? "on" : ""}`}
            >
              <span
                className={`tpl-thumb tpl-spec f-${t.id}`}
                style={{ "--accent": design.accent }}
              >
                <span className="s-name">Jane Doe</span>
                <span className="s-rule" />
                <span className="s-line" />
                <span className="s-line" />
              </span>
              <span className="t-name">{t.name}</span>
            </button>
          );
        })}
      </div>
      <div className="tpl-ink-row">
        <span className="tpl-label">Accent ink</span>
        <div
          className={`swatches ${accentLocked ? "locked" : ""}`}
          role="radiogroup"
          aria-label="Accent color for the resume"
        >
          {ACCENTS.map((a) => {
            const on = !accentLocked && design.accent === a.value;
            return (
              <button
                key={a.value}
                type="button"
                role="radio"
                aria-checked={on}
                aria-disabled={accentLocked}
                disabled={accentLocked}
                title={accentLocked ? "Europass is always printed in black" : a.name}
                onClick={() => onChange({ accent: a.value })}
                className={`swatch ${on ? "on" : ""}`}
                style={{ background: a.value }}
              />
            );
          })}
        </div>
        <span className="tpl-ink-name">
          {accentLocked ? "Europass prints in black" : accentName}
        </span>
      </div>
      {accentLocked && (
        <p className="tpl-note">
          Europass follows the EU format — About You, Work Experience, Education
          and Training, Digital Skills, Language Skills. For institutional
          submissions, the official europass.europa.eu portal is the reference.
        </p>
      )}
    </div>
  );
}
