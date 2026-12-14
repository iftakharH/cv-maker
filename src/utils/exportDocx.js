/**
 * DOCX export — a real Word document built by hand:
 * WordprocessingML (OOXML) parts packed into a stored (uncompressed)
 * ZIP archive. No dependencies, no network.
 */
import { formatRange } from "./exportPlainText.js";
import { cefrSummary } from "./europass.js";

const clean = (value) => (value == null ? "" : String(value).trim());

const hasContent = (entry) =>
  Object.entries(entry).some(
    ([key, value]) => key !== "id" && typeof value === "string" && value.trim() !== ""
  );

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

const xmlEscape = (value) =>
  String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/* ---------- WordprocessingML builders ---------- */

function run(text, { bold = false, size = 22 } = {}) {
  const props = `<w:rPr>${bold ? "<w:b/>" : ""}<w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr>`;
  return `<w:r>${props}<w:t xml:space="preserve">${xmlEscape(text)}</w:t></w:r>`;
}

function para(runs, { before = 0, after = 50, indent = 0, hanging = 0, rule = false } = {}) {
  const border = rule
    ? '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="2" w:color="000000"/></w:pBdr>'
    : "";
  const indentation = indent
    ? `<w:ind w:left="${indent}"${hanging ? ` w:hanging="${hanging}"` : ""}/>`
    : "";
  const pPr = `<w:pPr>${border}<w:spacing w:before="${before}" w:after="${after}"/>${indentation}</w:pPr>`;
  return `<w:p>${pPr}${runs}</w:p>`;
}

const sectionHeading = (title) =>
  para(run(title.toUpperCase(), { bold: true, size: 22 }), {
    before: 200,
    after: 70,
    rule: true,
  });

const bullet = (line) =>
  para(run(`•\u00a0${line}`, { size: 22 }), { after: 24, indent: 340, hanging: 240 });

function personLines(resume) {
  const c = resume.contact || {};
  const out = [];
  const contactLine = [c.location, c.phone, c.email, c.linkedin, c.website]
    .map(clean)
    .filter(Boolean)
    .join("  •  ");
  if (clean(c.fullName)) out.push(para(run(clean(c.fullName), { bold: true, size: 40 }), { after: 30 }));
  if (clean(c.title)) out.push(para(run(clean(c.title), { size: 24 }), { after: 30 }));
  if (contactLine) out.push(para(run(contactLine, { size: 20 }), { after: 120 }));
  return out;
}

/* ---------- Document body ---------- */

function documentBody(resume) {
  const hidden = new Set((resume.design || {}).hiddenSections || []);
  const out = [];

  if (!hidden.has("contact")) out.push(...personLines(resume));

  if (clean(resume.summary) && !hidden.has("summary")) {
    out.push(sectionHeading("Summary"));
    out.push(para(run(clean(resume.summary), { size: 22 })));
  }

  const filled = (key) => (hidden.has(key) ? [] : (resume[key] || []).filter(hasContent));

  const experience = filled("experience");
  if (experience.length) {
    out.push(sectionHeading("Work Experience"));
    experience.forEach((e) => {
      const head = [clean(e.role), clean(e.company)].filter(Boolean).join(" — ");
      const meta = [clean(e.location), formatRange(e.start, e.end, e.current)]
        .filter(Boolean)
        .join(" | ");
      if (head) out.push(para(run(head, { bold: true, size: 22 }), { before: 60, after: 0 }));
      if (meta) out.push(para(run(meta, { size: 20 }), { after: 30 }));
      bulletLines(e.bullets).forEach((line) => out.push(bullet(line)));
    });
  }

  const projects = filled("projects");
  if (projects.length) {
    out.push(sectionHeading("Projects"));
    projects.forEach((p) => {
      const head = [clean(p.name), clean(p.tech)].filter(Boolean).join(" — ");
      const meta = [clean(p.link), clean(p.date)].filter(Boolean).join(" | ");
      if (head) out.push(para(run(head, { bold: true, size: 22 }), { before: 60, after: 0 }));
      if (meta) out.push(para(run(meta, { size: 20 }), { after: 30 }));
      bulletLines(p.description).forEach((line) => out.push(bullet(line)));
    });
  }

  const volunteer = filled("volunteer");
  if (volunteer.length) {
    out.push(sectionHeading("Volunteer Experience"));
    volunteer.forEach((e) => {
      const head = [clean(e.role), clean(e.organization)].filter(Boolean).join(" — ");
      const meta = [clean(e.location), formatRange(e.start, e.end, e.current)]
        .filter(Boolean)
        .join(" | ");
      if (head) out.push(para(run(head, { bold: true, size: 22 }), { before: 60, after: 0 }));
      if (meta) out.push(para(run(meta, { size: 20 }), { after: 30 }));
      bulletLines(e.bullets).forEach((line) => out.push(bullet(line)));
    });
  }

  const education = filled("education");
  if (education.length) {
    out.push(sectionHeading("Education"));
    education.forEach((e) => {
      const head = [clean(e.degree), clean(e.school)].filter(Boolean).join(" — ");
      const meta = [clean(e.location), formatRange(e.start, e.end, false)]
        .filter(Boolean)
        .join(" | ");
      if (head) out.push(para(run(head, { bold: true, size: 22 }), { before: 60, after: 0 }));
      if (meta) out.push(para(run(meta, { size: 20 }), { after: 30 }));
      if (clean(e.details)) out.push(para(run(clean(e.details), { size: 22 })));
    });
  }

  const skills = hidden.has("skills") ? [] : skillTags(resume.skills);
  if (skills.length) {
    out.push(sectionHeading("Skills"));
    out.push(para(run(skills.join(", "), { size: 22 })));
  }

  const languages = filled("languages");
  if (languages.length) {
    out.push(sectionHeading("Languages"));
    const list = languages
      .map((l) => {
        const base = [clean(l.name), clean(l.proficiency)].filter(Boolean).join(" — ");
        const cefr = cefrSummary(l);
        return cefr ? `${base} (${cefr})` : base;
      })
      .filter(Boolean)
      .join(", ");
    out.push(para(run(list, { size: 22 })));
  }

  const certifications = filled("certifications");
  if (certifications.length) {
    out.push(sectionHeading("Certifications"));
    certifications.forEach((e) => {
      const tail = [clean(e.issuer), clean(e.year)].filter(Boolean).join(" | ");
      out.push(para(run(clean(e.name), { bold: true, size: 22 }), { before: 40, after: 0 }));
      if (tail) out.push(para(run(tail, { size: 20 }), { after: 20 }));
    });
  }

  const awards = filled("awards");
  if (awards.length) {
    out.push(sectionHeading("Awards & Honors"));
    awards.forEach((award) => {
      const tail = [clean(award.issuer), clean(award.year)].filter(Boolean).join(" | ");
      out.push(para(run(clean(award.name), { bold: true, size: 22 }), { before: 40, after: 0 }));
      if (tail) out.push(para(run(tail, { size: 20 }), { after: 20 }));
    });
  }

  const customSections = hidden.has("custom") ? [] : resume.customSections || [];
  customSections.forEach((section) => {
    const entries = (section.entries || []).filter(hasContent);
    if (!clean(section.title) || entries.length === 0) return;
    out.push(sectionHeading(clean(section.title)));
    entries.forEach((entry) => {
      const meta = [clean(entry.subheading), clean(entry.date)].filter(Boolean).join(" | ");
      if (clean(entry.heading)) out.push(para(run(clean(entry.heading), { bold: true, size: 22 }), { before: 60, after: 0 }));
      if (meta) out.push(para(run(meta, { size: 20 }), { after: 30 }));
      bulletLines(entry.description).forEach((line) => out.push(bullet(line)));
    });
  });

  return out.join("");
}

/* ---------- OOXML parts ---------- */

const W_NS = "http://schemas.openxmlformats.org/wordprocessingml/2006/main";

function buildParts(resume) {
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="${W_NS}"><w:body>${documentBody(resume)}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="850" w:right="850" w:bottom="850" w:left="850" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`;

  const stylesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:styles xmlns:w="${W_NS}"><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/><w:sz w:val="22"/><w:szCs w:val="22"/><w:lang w:val="en-US"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="50" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults></w:styles>`;

  const contentTypes = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>`;

  const rootRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>`;

  const documentRels = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`;

  return [
    { name: "[Content_Types].xml", data: contentTypes },
    { name: "_rels/.rels", data: rootRels },
    { name: "word/document.xml", data: documentXml },
    { name: "word/styles.xml", data: stylesXml },
    { name: "word/_rels/document.xml.rels", data: documentRels },
  ];
}

/* ---------- Stored ZIP writer (no compression) ---------- */

const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let c = i;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(bytes) {
  let crc = 0xffffffff;
  for (let i = 0; i < bytes.length; i += 1) {
    crc = CRC_TABLE[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function dosDateTime(date) {
  const time = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const day = ((date.getFullYear() - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { time, day };
}

export function zipStore(files) {
  const encoder = new TextEncoder();
  const entries = files.map((file) => {
    const nameBytes = encoder.encode(file.name);
    const data = typeof file.data === "string" ? encoder.encode(file.data) : file.data;
    return { nameBytes, data, crc: crc32(data) };
  });

  let localSize = 0;
  let centralSize = 0;
  entries.forEach((entry) => {
    localSize += 30 + entry.nameBytes.length + entry.data.length;
    centralSize += 46 + entry.nameBytes.length;
  });
  const total = localSize + centralSize + 22;
  const out = new Uint8Array(total);
  const view = new DataView(out.buffer);
  let offset = 0;
  const u16 = (value) => {
    view.setUint16(offset, value, true);
    offset += 2;
  };
  const u32 = (value) => {
    view.setUint32(offset, value >>> 0, true);
    offset += 4;
  };
  const bytes = (arr) => {
    out.set(arr, offset);
    offset += arr.length;
  };

  const stamp = dosDateTime(new Date());
  const localOffsets = [];

  entries.forEach((entry) => {
    localOffsets.push(offset);
    u32(0x04034b50);
    u16(20); // version needed
    u16(0x0800); // UTF-8 file names
    u16(0); // stored (no compression)
    u16(stamp.time);
    u16(stamp.day);
    u32(entry.crc);
    u32(entry.data.length);
    u32(entry.data.length);
    u16(entry.nameBytes.length);
    u16(0);
    bytes(entry.nameBytes);
    bytes(entry.data);
  });

  const centralStart = offset;
  entries.forEach((entry, index) => {
    u32(0x02014b50);
    u16(20); // version made by
    u16(20); // version needed
    u16(0x0800);
    u16(0);
    u16(stamp.time);
    u16(stamp.day);
    u32(entry.crc);
    u32(entry.data.length);
    u32(entry.data.length);
    u16(entry.nameBytes.length);
    u16(0);
    u16(0);
    u16(0);
    u16(0);
    u32(0);
    u32(localOffsets[index]);
    bytes(entry.nameBytes);
  });

  const centralEnd = offset;
  u32(0x06054b50);
  u16(0);
  u16(0);
  u16(entries.length);
  u16(entries.length);
  u32(centralEnd - centralStart);
  u32(centralStart);
  u16(0);

  return out;
}

/**
 * Compiles the resume into a .docx file as a Uint8Array.
 * ATS-safe: Arial, single column, plain • bullets, 15 mm margins.
 */
export default function exportDocx(resume) {
  return zipStore(buildParts(resume));
}
