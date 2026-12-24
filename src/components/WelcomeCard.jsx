/**
 * First-run card shown while the active profile is still empty.
 * Styled as a fresh job ticket: offers the two useful paths —
 * start blank, or load the example.
 */
export default function WelcomeCard({ onExample, onBlank }) {
  return (
    <section className="welcome">
      <div className="welcome-head">
        <span className="lp-kicker">START HERE</span>
        <span className="welcome-file">FILE 01 · NEW RESUME</span>
      </div>
      <h2 className="welcome-title">Let&rsquo;s build your resume.</h2>
      <p className="welcome-text">
        Fill the numbered plates below — about 15–20 minutes for a finished,
        ATS-ready resume. The checklist, keyword matcher and live proof update
        as you type, and everything autosaves in this browser.
      </p>
      <div className="welcome-actions">
        <button type="button" className="btn sun" onClick={onExample}>
          Load the example
        </button>
        <button type="button" className="btn" onClick={onBlank}>
          Start blank
        </button>
      </div>
      <p className="welcome-note">
        No account · no watermark · your data never leaves this browser
      </p>
    </section>
  );
}
