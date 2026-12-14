import Icon from "./Icon.jsx";

const makeId = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;

/**
 * Generic repeatable-entry editor used by every repeatable resume
 * section. Supports add / duplicate / remove / reorder.
 *
 * Props:
 *  - itemLabel   : singular name, e.g. "Position"
 *  - entries     : array of entry objects (each with a unique `id`)
 *  - fields      : field config [{ name, label, type, placeholder, span }]
 *  - entryTitle  : fn(entry) -> short title shown in the entry header
 *  - createEntry : fn() -> new blank entry object
 *  - onChange    : fn(nextEntries) -> parent state update
 *  - orderHint   : small caption after the entry count
 *  - emptyHint   : node shown when the section has no entries
 */
export default function SectionEditor({
  itemLabel,
  entries,
  fields,
  entryTitle,
  createEntry,
  onChange,
  orderHint = "most recent first",
  emptyHint,
}) {
  const updateEntry = (id, name, value) =>
    onChange(entries.map((e) => (e.id === id ? { ...e, [name]: value } : e)));

  const removeEntry = (id) => onChange(entries.filter((e) => e.id !== id));

  const duplicateEntry = (id) => {
    const index = entries.findIndex((e) => e.id === id);
    if (index === -1) return;
    const clone = { ...entries[index], id: makeId() };
    const next = [...entries];
    next.splice(index + 1, 0, clone);
    onChange(next);
  };

  const moveEntry = (id, direction) => {
    const index = entries.findIndex((e) => e.id === id);
    const target = index + direction;
    if (index === -1 || target < 0 || target >= entries.length) return;
    const next = [...entries];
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
          {entries.length} {entries.length === 1 ? "ENTRY" : "ENTRIES"}
          {orderHint ? ` · ${orderHint.toUpperCase()}` : ""}
        </span>
        <button
          type="button"
          onClick={() => onChange([...entries, createEntry()])}
          className="addbtn"
        >
          <Icon name="plus" size={12} />
          Add {itemLabel.toLowerCase()}
        </button>
      </div>

      {entries.length === 0 && (
        <div className="empty-note">
          {emptyHint || (
            <>
              No entries yet — click <b>Add {itemLabel.toLowerCase()}</b> to
              create one.
            </>
          )}
        </div>
      )}

      <div>
        {entries.map((entry, index) => (
          <div key={entry.id} className="ecard">
            <div className="ehead">
              <span className="eidx">{String(index + 1).padStart(2, "0")}</span>
              <span className="etitle">
                {entryTitle(entry) || `New ${itemLabel.toLowerCase()}`}
              </span>
              <span className="flex-1" />
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveEntry(entry.id, -1)}
                  disabled={index === 0}
                  title="Move up"
                  aria-label={`Move ${itemLabel.toLowerCase()} up`}
                  className="ibtn"
                >
                  <Icon name="up" size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => moveEntry(entry.id, 1)}
                  disabled={index === entries.length - 1}
                  title="Move down"
                  aria-label={`Move ${itemLabel.toLowerCase()} down`}
                  className="ibtn"
                >
                  <Icon name="down" size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => duplicateEntry(entry.id)}
                  title="Duplicate"
                  aria-label={`Duplicate ${itemLabel.toLowerCase()}`}
                  className="ibtn"
                >
                  <Icon name="dup" size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => removeEntry(entry.id)}
                  title="Remove"
                  aria-label={`Remove ${itemLabel.toLowerCase()}`}
                  className="ibtn danger"
                >
                  <Icon name="x" size={13} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-x-3 sm:grid-cols-2">
              {fields.map((field) => {
                if (field.type === "checkbox") {
                  const cid = `${entry.id}-${field.name}`;
                  return (
                    <div
                      key={field.name}
                      className="fld-check sm:col-span-2"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        margin: "2px 0 12px",
                      }}
                    >
                      <input
                        type="checkbox"
                        id={cid}
                        checked={Boolean(entry[field.name])}
                        onChange={(ev) =>
                          updateEntry(entry.id, field.name, ev.target.checked)
                        }
                        className="h-4 w-4 accent-[#17181A]"
                      />
                      <label
                        htmlFor={cid}
                        style={{
                          fontSize: 12.5,
                          fontWeight: 500,
                          letterSpacing: 0,
                          textTransform: "none",
                          color: "var(--ink)",
                          cursor: "pointer",
                        }}
                      >
                        {field.label}
                      </label>
                    </div>
                  );
                }

                if (field.type === "select") {
                  const cid = `${entry.id}-${field.name}`;
                  return (
                    <div key={field.name} className={field.span === 2 ? "sm:col-span-2" : ""}>
                      <div className="fld">
                        <label htmlFor={cid}>{field.label}</label>
                        <select
                          id={cid}
                          value={entry[field.name] || ""}
                          onChange={(ev) =>
                            updateEntry(entry.id, field.name, ev.target.value)
                          }
                          className="inp inp-select"
                        >
                          <option value="">—</option>
                          {(field.options || []).map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  );
                }

                const cid = `${entry.id}-${field.name}`;
                const common = {
                  id: cid,
                  value: entry[field.name] || "",
                  onChange: (ev) =>
                    updateEntry(entry.id, field.name, ev.target.value),
                  placeholder: field.placeholder || "",
                  className: "inp",
                };

                return (
                  <div key={field.name} className={field.span === 2 ? "sm:col-span-2" : ""}>
                    <div className="fld">
                      <label htmlFor={cid}>{field.label}</label>
                      {field.type === "textarea" ? (
                        <textarea rows={4} {...common} />
                      ) : (
                        <input type="text" {...common} />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
