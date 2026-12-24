import { describe, expect, it } from "vitest";
import { atsChecks, atsScore } from "./atsScore.js";
import { computeLevels } from "./sectionLevel.js";
import { TEMPLATES, templateById } from "./templates.js";
import sampleResume from "./sampleResume.js";

describe("atsScore", () => {
  it("scores the example resume as fully ready", () => {
    const score = atsScore(sampleResume(), []);
    expect(score.total).toBe(8);
    expect(score.passed).toBe(8);
    expect(score.complete).toBe(true);
    expect(score.pct).toBe(100);
  });

  it("scores an empty resume as all failing", () => {
    const score = atsScore({}, []);
    expect(score.passed).toBe(0);
    expect(score.complete).toBe(false);
    expect(score.pct).toBe(0);
  });

  it("skips checks for hidden sections", () => {
    const labels = atsChecks(sampleResume(), ["summary", "skills"]).map((c) => c.text);
    expect(labels.some((t) => t.includes("professional summary"))).toBe(false);
    expect(labels.some((t) => t.includes("relevant skills"))).toBe(false);
    expect(labels.some((t) => t.includes("work experience"))).toBe(true);
  });

  it("tags each check with its target section", () => {
    const checks = atsChecks(sampleResume(), []);
    expect(checks[0].section).toBe("contact");
    expect(checks.find((c) => c.text.includes("professional summary")).section).toBe("summary");
    expect(checks.find((c) => c.text.includes("work experience")).section).toBe("experience");
    expect(checks.find((c) => c.text.includes("education entry")).section).toBe("education");
    expect(checks.find((c) => c.text.includes("relevant skills")).section).toBe("skills");
  });

  it("never divides by zero when everything is hidden", () => {
    const score = atsScore(sampleResume(), [
      "contact",
      "summary",
      "experience",
      "education",
      "skills",
    ]);
    expect(score.total).toBe(0);
    expect(score.pct).toBe(0);
    expect(score.complete).toBe(false);
  });
});

describe("computeLevels", () => {
  it("marks the example's core sections complete", () => {
    const levels = computeLevels(sampleResume());
    expect(levels.contact).toBe("complete");
    expect(levels.summary).toBe("complete");
    expect(levels.experience).toBe("complete");
    expect(levels.education).toBe("complete");
    expect(levels.skills).toBe("complete");
    expect(levels.languages).toBe("complete");
  });

  it("marks an untouched resume as empty everywhere", () => {
    const levels = computeLevels({});
    for (const value of Object.values(levels)) {
      expect(value).toBe("empty");
    }
  });

  it("reports partial progress", () => {
    const levels = computeLevels({
      contact: { fullName: "Jane Doe" },
      summary: "Short summary",
      experience: [{ id: "1", role: "Designer", company: "", bullets: "" }],
      skills: "Figma, React",
    });
    expect(levels.contact).toBe("partial");
    expect(levels.summary).toBe("partial");
    expect(levels.experience).toBe("partial");
    expect(levels.skills).toBe("partial");
    expect(levels.education).toBe("empty");
  });
});

describe("template registry", () => {
  it("falls back to Classic for unknown ids", () => {
    expect(templateById("does-not-exist").id).toBe("classic");
  });

  it("gives Europass its official section names", () => {
    const europass = templateById("europass");
    expect(europass.entryLayout).toBe("europass");
    expect(europass.headers.summary).toBe("About You");
    expect(europass.headers.education).toBe("Education and Training");
    expect(europass.headers.skills).toBe("Digital Skills");
    expect(europass.headers.languages).toBe("Language Skills");
  });

  it("ships nine templates across Standard and Europass", () => {
    const ids = TEMPLATES.map((t) => t.id);
    expect(ids).toHaveLength(9);
    expect(new Set(ids).size).toBe(9);
    expect(ids).toEqual(
      expect.arrayContaining(["minimal", "bold", "executive"])
    );
    const standard = TEMPLATES.filter((t) => t.group === "standard");
    const europass = TEMPLATES.filter((t) => t.group === "europass");
    expect(standard).toHaveLength(8);
    expect(europass).toHaveLength(1);
    // every standard template keeps real multi-word ATS section headings
    expect(templateById("minimal").group).toBe("standard");
    expect(templateById("bold").group).toBe("standard");
    expect(templateById("executive").group).toBe("standard");
  });
});
