/**
 * First-run card shown while the active profile is still empty.
 * Offers the two useful paths: start blank, or load the example.
 */
export default function WelcomeCard({ onExample, onBlank }) {
  return (
    <section className="welcome">
      <span className="lp-kicker">Start here</span>
      <h2 className="welcome-title">Let&rsquo;s build your resume.</h2>
      <p className="welcome-text">
        Fill in the sections below — the checklist, keyword matcher and live
        preview update as you type, and everything autosaves in this browser.
      </p>
      <div className="welcome-actions">
        <button type="button" className="btn primary" onClick={onExample}>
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
