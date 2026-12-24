import { useMemo } from "react";
import exportPlainText from "../utils/exportPlainText.js";
import { extractKeywords, matchKeywords } from "../utils/keywordMatch.js";

/**
 * Client-side ATS keyword matcher: paste a job description and see
 * which of its key terms already appear in the resume and which are
 * missing. Runs entirely in the browser.
 */
export default function KeywordMatcher({ resume, onChange }) {
  const jobDescription = String(resume.jobDescription || "");
  const resumeText = useMemo(() => exportPlainText(resume), [resume]);
  const results = useMemo(
    () => matchKeywords(resumeText, extractKeywords(jobDescription)),
    [jobDescription, resumeText]
  );

  const found = results.filter((item) => item.found);
  const missing = results.filter((item) => !item.found);
  const total = results.length;
  const pct = total ? Math.round((found.length / total) * 100) : 0;

  return (
    <section className="slip kw-slip">
      <div className="slip-head kw-head">
        <h2 className="slip-title">Job keyword match</h2>
        {total > 0 && (
          <span className="slip-score kw-score">
            {found.length}/{total}
            <em>found</em>
          </span>
        )}
      </div>

      <div className="kw-body">
        <div className="fld">
          <label htmlFor="kw-jd">Target job description</label>
          <textarea
            id="kw-jd"
            rows={3}
            value={jobDescription}
            onChange={(event) => onChange({ jobDescription: event.target.value })}
            placeholder="Paste the job posting here — its key terms are compared with your resume as you type…"
            className="inp kw-input"
          />
        </div>

        {total > 0 ? (
          <>
            <div className="meter kw-meter" aria-hidden="true">
              <i style={{ width: `${pct}%` }} />
            </div>
            <p className="kw-summary">
              {missing.length === 0
                ? "Every key term from the posting appears in your resume — tailor the wording and apply."
                : `${missing.length} of ${total} key terms are missing. Work the honest ones into your bullet points — never paste a keyword list.`}
            </p>

            {missing.length > 0 && (
              <div className="kw-group">
                <span className="kw-label">Missing from your resume</span>
                <div className="kw-chips">
                  {missing.map((item) => (
                    <span key={item.term} className="kw-chip miss">
                      {item.term}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {found.length > 0 && (
              <div className="kw-group">
                <span className="kw-label">Found in your resume</span>
                <div className="kw-chips">
                  {found.map((item) => (
                    <span key={item.term} className="kw-chip hit">
                      {item.term}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <p className="kw-empty">
            {jobDescription.trim().length > 0
              ? "No clear key terms found yet — paste a longer description (a few sentences or the full posting)."
              : "Paste a job posting above. Nothing leaves this page — the matching runs in your browser."}
          </p>
        )}
      </div>
    </section>
  );
}
