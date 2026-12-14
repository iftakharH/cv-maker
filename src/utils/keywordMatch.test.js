import { describe, expect, it } from "vitest";
import { extractKeywords, matchKeywords } from "./keywordMatch.js";

const JD = `We are looking for a Senior Product Designer to join our team. You will own end-to-end product design for our B2B analytics platform. Requirements: 5+ years of experience with Figma, design systems, prototyping and user research. Experience with HTML/CSS and accessibility (WCAG) is a strong plus. Familiarity with React and data visualization. Excellent stakeholder management and communication skills.`;

describe("extractKeywords", () => {
  it("returns nothing for empty text", () => {
    expect(extractKeywords("")).toEqual([]);
    expect(extractKeywords(null)).toEqual([]);
  });

  it("extracts known skills, repeated words and phrases", () => {
    const keys = extractKeywords(JD).map((k) => k.key);
    for (const expected of [
      "design systems",
      "user research",
      "stakeholder management",
      "data visualization",
      "figma",
      "wcag",
      "react",
      "html/css",
      "prototyping",
    ]) {
      expect(keys).toContain(expected);
    }
  });

  it("drops stopwords and generic posting words", () => {
    const keys = extractKeywords(JD).map((k) => k.key);
    for (const bad of ["we", "are", "looking", "for", "team", "experience", "requirements", "join", "product design"]) {
      expect(keys).not.toContain(bad);
    }
  });

  it("honours the limit", () => {
    expect(extractKeywords(JD, 5).length).toBeLessThanOrEqual(5);
    expect(extractKeywords(JD).length).toBeLessThanOrEqual(18);
  });
});

describe("matchKeywords", () => {
  it("matches case-insensitively and tolerates plurals and variants", () => {
    const results = matchKeywords(
      "Senior Product Designer. Skills: Figma, design system, React, html css",
      [
        { term: "Figma", key: "figma" },
        { term: "design systems", key: "design systems" },
        { term: "React", key: "react" },
        { term: "HTML/CSS", key: "html/css" },
        { term: "WCAG", key: "wcag" },
      ]
    );
    expect(results.map((r) => r.found)).toEqual([true, true, true, true, false]);
  });

  it("does not match inside unrelated words", () => {
    const results = matchKeywords("reactive gopher", [
      { term: "React", key: "react" },
      { term: "Go", key: "go" },
    ]);
    expect(results.map((r) => r.found)).toEqual([false, false]);
  });

  it("matches C++-style tokens exactly", () => {
    const results = matchKeywords("Experience with C++ and C#", [
      { term: "C++", key: "c++" },
      { term: "C#", key: "c#" },
      { term: "Go", key: "go" },
    ]);
    expect(results.map((r) => r.found)).toEqual([true, true, false]);
  });

  it("handles an empty resume", () => {
    const results = matchKeywords("", [{ term: "Figma", key: "figma" }]);
    expect(results[0].found).toBe(false);
  });
});
