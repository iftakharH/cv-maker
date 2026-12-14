import { describe, expect, it } from "vitest";
import exportDocx from "./exportDocx.js";
import sampleResume from "./sampleResume.js";

const decode = (bytes) => new TextDecoder("latin1").decode(bytes);

describe("exportDocx", () => {
  it("builds a ZIP archive with the required OOXML parts", () => {
    const bytes = exportDocx(sampleResume());
    expect(bytes).toBeInstanceOf(Uint8Array);
    expect(bytes[0]).toBe(0x50); // "P"
    expect(bytes[1]).toBe(0x4b); // "K"
    const text = decode(bytes);
    for (const part of [
      "[Content_Types].xml",
      "_rels/.rels",
      "word/document.xml",
      "word/styles.xml",
      "word/_rels/document.xml.rels",
    ]) {
      expect(text).toContain(part);
    }
  });

  it("contains the resume content with Arial and A4 page setup", () => {
    const text = decode(exportDocx(sampleResume()));
    expect(text).toContain("Jane Doe");
    expect(text).toContain("WORK EXPERIENCE");
    expect(text).toContain("Arial");
    expect(text).toContain('w:w="11906" w:h="16838"'); // A4
    expect(text).toContain("Listening B2"); // CEFR levels
  });

  it("omits hidden sections and hidden contact", () => {
    const resume = sampleResume();
    resume.design.hiddenSections = ["education", "contact"];
    const text = decode(exportDocx(resume));
    expect(text).not.toContain("EDUCATION");
    expect(text).not.toContain("Jane Doe");
    expect(text).toContain("WORK EXPERIENCE");
  });

  it("keeps XML well-formed with special characters", () => {
    const resume = sampleResume();
    resume.contact.fullName = "Jane <Doe> & Co";
    const text = decode(exportDocx(resume));
    expect(text).toContain("Jane &lt;Doe&gt; &amp; Co");
    expect(text).not.toContain("<Doe>");
  });
});
