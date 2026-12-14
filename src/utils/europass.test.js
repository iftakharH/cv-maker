import { describe, expect, it } from "vitest";
import {
  CEFR_FIELDS,
  CEFR_LEVELS,
  cefrCells,
  cefrSummary,
  epDate,
  epRange,
} from "./europass.js";

describe("epDate", () => {
  it("converts month names to MM/YYYY", () => {
    expect(epDate("Mar 2022")).toBe("03/2022");
    expect(epDate("March 2022")).toBe("03/2022");
    expect(epDate("Sept 2022")).toBe("09/2022");
    expect(epDate("Dec 2019")).toBe("12/2019");
  });

  it("normalises numeric forms", () => {
    expect(epDate("3/2022")).toBe("03/2022");
    expect(epDate("03/2022")).toBe("03/2022");
    expect(epDate("2022-03")).toBe("03/2022");
    expect(epDate("12/03/2022")).toBe("12/03/2022");
    expect(epDate("12 March 2022")).toBe("12/03/2022");
    expect(epDate("March 12, 2022")).toBe("12/03/2022");
  });

  it("keeps Present, years and unknown text", () => {
    expect(epDate("Present")).toBe("Present");
    expect(epDate("present")).toBe("Present");
    expect(epDate("2019")).toBe("2019");
    expect(epDate("summer 2020")).toBe("summer 2020");
    expect(epDate("")).toBe("");
    expect(epDate(null)).toBe("");
  });
});

describe("epRange", () => {
  it("joins converted dates", () => {
    expect(epRange("Jun 2019", "Feb 2022", false)).toBe("06/2019 – 02/2022");
    expect(epRange("Mar 2022", "", true)).toBe("03/2022 – Present");
    expect(epRange("", "", false)).toBe("");
  });
});

describe("CEFR helpers", () => {
  it("lists filled cells in official order", () => {
    const language = {
      listening: "B2",
      reading: "C1",
      writing: "C1",
      spokenInteraction: "",
      spokenProduction: "B2",
    };
    expect(cefrCells(language)).toEqual([
      ["Listening", "B2"],
      ["Reading", "C1"],
      ["Spoken production", "B2"],
      ["Writing", "C1"],
    ]);
    expect(cefrSummary(language)).toBe(
      "Listening B2, Reading C1, Spoken production B2, Writing C1"
    );
    expect(cefrSummary({})).toBe("");
    expect(CEFR_FIELDS).toHaveLength(5);
    expect(CEFR_LEVELS).toEqual(["A1", "A2", "B1", "B2", "C1", "C2"]);
  });
});
