import SectionEditor from "./SectionEditor.jsx";
import Icon from "./Icon.jsx";

const makeId = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

const CUSTOM_ENTRY_FIELDS = [
  {
    name: "heading",
    label: "Title / Heading",
    placeholder: "Publication title, membership, interest…",
    span: 2,
  },
  {
    name: "subheading",
    label: "Organization / Context",
    placeholder: "Organization, publisher, or relevant context",
    span: 1,
  },
  { name: "date", label: "Date", placeholder: "2024", span: 1 },
  {
    name: "description",
    label: "Details (one bullet per line)",
    type: "textarea",
    placeholder: "Add the details that matter for this section",
    span: 2,
  },
];

const createCustomEntry = () => ({
  id: makeId(),
  heading: "",
  subheading: "",
  date: "",
  description: "",
});

const createCustomSection = () => ({
  id: makeId(),
  title: "",
  entries: [],
});

export default function CustomSectionsEditor({ sections, onChange }) {
  const updateSection = (id, patch) =>
    onChange(
      sections.map((section) =>
        section.id === id ? { ...section, ...patch } : section
      )
    );

  const removeSection = (id) =>
    onChange(sections.filter((section) => section.id !== id));

  const moveSection = (id, direction) => {
    const index = sections.findIndex((section) => section.id === id);
    const target = index + direction;
    if (index === -1 || target < 0 || target >= sections.length) return;

    const next = [...sections];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    onChange(next);
  };

  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <span
          className="font-mono text-[10px] tracking-[0.08em]"
          style={{ color: "var(--ink-faint)" }}
        >
          {sections.length} {sections.length === 1 ? "SECTION" : "SECTIONS"}
        </span>
        <button
          type="button"
          onClick={() => onChange([...sections, createCustomSection()])}
          className="addbtn"
        >
          <Icon name="plus" size={12} />
          Add section
        </button>
      </div>

      {sections.length === 0 && (
        <div className="empty-note">
          Name a section anything your field expects — <b>Publications</b>,{" "}
          <b>Interests</b>, <b>Memberships</b>, <b>Conferences</b>,{" "}
          <b>Speaking</b> — then add entries to it. The name you type becomes
          the header on the resume.
        </div>
      )}

      <div>
        {sections.map((section, index) => (
          <div key={section.id} className="ecard">
            <div className="ehead">
              <span className="eidx">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="etitle">
                {section.title || "New section"}
              </span>
              <span className="flex-1" />
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveSection(section.id, -1)}
                  disabled={index === 0}
                  title="Move section up"
                  aria-label="Move custom section up"
                  className="ibtn"
                >
                  <Icon name="up" size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => moveSection(section.id, 1)}
                  disabled={index === sections.length - 1}
                  title="Move section down"
                  aria-label="Move custom section down"
                  className="ibtn"
                >
                  <Icon name="down" size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => removeSection(section.id)}
                  title="Remove section"
                  aria-label="Remove custom section"
                  className="ibtn danger"
                >
                  <Icon name="x" size={13} />
                </button>
              </div>
            </div>

            <div className="mb-4">
              <div className="fld">
                <label htmlFor={`cs-title-${section.id}`}>Section name</label>
                <input
                  id={`cs-title-${section.id}`}
                  type="text"
                  value={section.title || ""}
                  onChange={(event) =>
                    updateSection(section.id, { title: event.target.value })
                  }
                  placeholder="Publications, Interests, Memberships…"
                  className="inp"
                />
              </div>
            </div>

            <SectionEditor
              itemLabel="Entry"
              orderHint=""
              entries={section.entries || []}
              fields={CUSTOM_ENTRY_FIELDS}
              entryTitle={(entry) => String(entry.heading || "").trim()}
              createEntry={createCustomEntry}
              onChange={(entries) => updateSection(section.id, { entries })}
              emptyHint={
                <>
                  Entries appear under this heading on the resume. One detail
                  per line renders as a bullet.
                </>
              }
            />
          </div>
        ))}
      </div>
    </div>
  );
}
