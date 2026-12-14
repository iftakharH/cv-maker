import { describe, expect, it } from "vitest";
import exportPlainText from "./exportPlainText.js";
import exportLatex from "./exportLatex.js";
import exportHtml from "./exportHtml.js";
import sampleResume from "./sampleResume.js";

const withExtras = () => {
  const resume = sampleResume();
  resume.awards = [
    { id: "a1", name: "Design Excellence Award", issuer: "AIGA", year: "2022" },
  ];
  resume.customSections = [
    {
      id: "c1",
      title: "Publications",
      entries: [
        {
          id: "e1",
          heading: "Paper One",
          subheading: "Journal",
          date: "2023",
          description: "Detail line",
        },
      ],
    },
  ];
  return resume;
};

describe("exportPlainText", () => {
  it("includes every filled section", () => {
    const txt = exportPlainText(withExtras());
    for (const header of [
      "SUMMARY",
      "WORK EXPERIENCE",
      "PROJECTS",
      "EDUCATION",
      "SKILLS",
      "LANGUAGES",
      "AWARDS & HONORS",
      "PUBLICATIONS",
    ]) {
      expect(txt).toContain(header);
    }
    expect(txt).toContain("• Redesigned the analytics suite; weekly active usage up 34%.");
  });

  it("includes CEFR levels for languages", () => {
    expect(exportPlainText(sampleResume())).toContain("Listening B2");
  });

  it("drops hidden sections and hidden contact", () => {
    const resume = withExtras();
    resume.design.hiddenSections = ["summary", "skills", "contact", "custom"];
    const txt = exportPlainText(resume);
    for (const gone of ["SUMMARY", "SKILLS", "Jane Doe", "PUBLICATIONS"]) {
      expect(txt).not.toContain(gone);
    }
    for (const kept of ["WORK EXPERIENCE", "EDUCATION", "Acme Corp"]) {
      expect(txt).toContain(kept);
    }
  });

  it("handles an empty resume", () => {
    expect(exportPlainText({})).toBe("\n");
  });
});

describe("exportLatex", () => {
  it("is a complete document", () => {
    const tex = exportLatex(sampleResume());
    expect(tex).toContain("\\documentclass[11pt,a4paper]{article}");
    expect(tex).toContain("\\usepackage{enumitem}");
    expect(tex.trim().endsWith("\\end{document}")).toBe(true);
  });

  it("escapes the Awards heading exactly once", () => {
    const tex = exportLatex(withExtras());
    expect(tex).toContain("\\section*{Awards \\& Honors}");
    expect(tex).not.toContain("textbackslash");
  });

  it("escapes special characters in content", () => {
    const resume = sampleResume();
    resume.contact.fullName = "A&B_Corp $100 50% #1";
    const tex = exportLatex(resume);
    expect(tex).toContain("A\\&B\\_Corp \\$100 50\\% \\#1");
  });

  it("includes CEFR levels and bullet items", () => {
    const tex = exportLatex(withExtras());
    expect(tex).toContain("Listening B2");
    expect(tex).toContain("\\item Redesigned the analytics suite; weekly active usage up 34\\%.");
    expect(tex).toContain("\\section*{Publications}");
  });

  it("drops hidden sections, hidden custom sections and hidden contact", () => {
    const resume = withExtras();
    resume.design.hiddenSections = ["summary", "skills", "contact", "custom"];
    const tex = exportLatex(resume);
    for (const gone of [
      "section*{Summary}",
      "section*{Skills}",
      "Jane Doe",
      "Publications",
    ]) {
      expect(tex).not.toContain(gone);
    }
    expect(tex).toContain("section*{Work Experience}");
  });
});

describe("exportHtml", () => {
  it("produces a standalone, escaped document", () => {
    const resume = sampleResume();
    resume.contact.fullName = "Jane <script>alert(1)</script>";
    const html = exportHtml(resume);
    expect(html).toContain("<!doctype html>");
    expect(html).toContain("Jane &lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).not.toContain("<script>alert");
    expect(html).toContain("@page { size: A4; margin: 15mm; }");
  });

  it("includes CEFR levels and custom sections", () => {
    const html = exportHtml(withExtras());
    expect(html).toContain("Listening B2");
    expect(html).toContain("<h2>Publications</h2>");
  });

  it("drops hidden sections and hidden contact", () => {
    const resume = withExtras();
    resume.design.hiddenSections = ["summary", "skills", "contact", "custom"];
    const html = exportHtml(resume);
    for (const gone of [
      "<h1>Jane Doe</h1>",
      "<h2>Summary</h2>",
      "<h2>Skills</h2>",
      "Publications",
    ]) {
      expect(html).not.toContain(gone);
    }
    expect(html).toContain("Work Experience");
  });
});
