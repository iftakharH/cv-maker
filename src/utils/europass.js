const MONTHS = {
  jan: "01",
  feb: "02",
  mar: "03",
  apr: "04",
  may: "05",
  jun: "06",
  jul: "07",
  aug: "08",
  sep: "09",
  oct: "10",
  nov: "11",
  dec: "12",
};

const clean = (value) => (value == null ? "" : String(value).trim());
const monthNum = (word) => MONTHS[String(word).slice(0, 3).toLowerCase()];

/**
 * Normalises a date the way the Europass CV expects it:
 * MM/YYYY for month + year, DD/MM/YYYY for full dates,
 * "Present" for ongoing, anything else left exactly as typed.
 */
export function epDate(value) {
  const s = clean(value);
  if (!s) return "";
  if (/^present$/i.test(s)) return "Present";

  // 3/2022 → 03/2022, 03/2022 stays
  if (/^(0?[1-9]|1[0-2])\/\d{4}$/.test(s)) {
    const [m, y] = s.split("/");
    return `${m.padStart(2, "0")}/${y}`;
  }
  // DD/MM/YYYY stays
  if (/^\d{2}\/\d{2}\/\d{4}$/.test(s)) return s;
  // 2022-03 or 2022/3 → 03/2022
  if (/^\d{4}[-/]\d{1,2}$/.test(s)) {
    const [y, m] = s.split(/[-/]/);
    if (Number(m) >= 1 && Number(m) <= 12) return `${m.padStart(2, "0")}/${y}`;
  }
  // "Mar 2022" / "March 2022" / "Sept 2022"
  let m = s.match(/^([A-Za-z]{3,9})\.?\s+(\d{4})$/);
  if (m) {
    const mm = monthNum(m[1]);
    if (mm) return `${mm}/${m[2]}`;
  }
  // "12 March 2022" / "12 Mar 2022"
  m = s.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\.?\s+(\d{4})$/);
  if (m) {
    const mm = monthNum(m[2]);
    if (mm) return `${m[1].padStart(2, "0")}/${mm}/${m[3]}`;
  }
  // "March 12, 2022"
  m = s.match(/^([A-Za-z]{3,9})\.?\s+(\d{1,2}),?\s+(\d{4})$/);
  if (m) {
    const mm = monthNum(m[1]);
    if (mm) return `${m[2].padStart(2, "0")}/${mm}/${m[3]}`;
  }
  if (/^\d{4}$/.test(s)) return s;
  return s;
}

/** "03/2022 – Present" style Europass range. */
export function epRange(start, end, current) {
  const s = epDate(start);
  const e = current ? "Present" : epDate(end);
  if (s && e) return `${s} – ${e}`;
  return s || e || "";
}

/** The five Europass language self-assessment skills, in official order. */
export const CEFR_FIELDS = [
  ["listening", "Listening"],
  ["reading", "Reading"],
  ["spokenInteraction", "Spoken interaction"],
  ["spokenProduction", "Spoken production"],
  ["writing", "Writing"],
];

export const CEFR_LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];

/** Filled CEFR cells for one language: [[label, level], ...] */
export function cefrCells(language) {
  return CEFR_FIELDS.map(([key, label]) => [label, clean(language[key])]).filter(
    ([, value]) => Boolean(value)
  );
}

/** "Listening B2, Reading C1, …" — used by the text/LaTeX/HTML exports. */
export function cefrSummary(language) {
  return cefrCells(language)
    .map(([label, value]) => `${label} ${value}`)
    .join(", ");
}
