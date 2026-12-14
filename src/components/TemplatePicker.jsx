import { TEMPLATES, TEMPLATE_GROUPS } from "../utils/templates.js";

const ACCENTS = [
  { value: "#000000", name: "Black" },
  { value: "#1F3A5F", name: "Ink blue" },
  { value: "#7B1E1E", name: "Oxblood" },
  { value: "#1E4D3B", name: "Forest" },
  { value: "#6B4A16", name: "Umber" },
];

/**
 * Template and accent controls for the resume document.
 * Two families: Standard templates and the Europass structure.
 * Every template stays ATS-safe: single column, standard fonts.
 */
export default function TemplatePicker({ design, onChange }) {
  const accentLocked = design.template === "europass";

  return (
    <div className="tpl-picker no-print">
      <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-3">
        <span className="tpl-label">TEMPLATE</span>
        <div className="tpl-group">
          {TEMPLATE_GROUPS.map((group) => {
            const groupTemplates = TEMPLATES.filter((t) => t.group === group.id);
            if (groupTemplates.length === 0) return null;
            return (
              <div key={group.id} className="tpl-group">
                {group.id === "europass" && (
                  <span className="tpl-label" style={{ marginRight: 2 }}>
                    {group.label.toUpperCase()} →
                  </span>
                )}
                {groupTemplates.map((t) => {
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
                          : t.blurb
                      }
                      className={`tpl-tab ${on ? "on" : ""}`}
                    >
                      <span
                        className={`tpl-spec f-${t.id}`}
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
            );
          })}
        </div>
      </div>
      <div className="flex w-full flex-wrap items-center gap-x-4 gap-y-2">
        <span className="tpl-label">ACCENT</span>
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
          <span className="tpl-label">
            {accentLocked
              ? "EUROPASS STAYS BLACK"
              : ACCENTS.find((a) => a.value === design.accent)?.name || "Custom"}
          </span>
        </div>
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
