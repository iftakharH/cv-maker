import { useEffect, useState } from "react";
import { TEMPLATES } from "../utils/templates.js";

/** Small, true-to-template miniature of the resume sheet for the gallery. */
function MiniResume({ template }) {
  const isEuropass = template.id === "europass";
  return (
    <div
      className={`mini-sheet tpl-${template.id}`}
      style={{ "--accent": template.tone }}
      aria-hidden="true"
    >
      {isEuropass ? (
        <>
          <div className="ms-head">
            <span className="ms-cv">Curriculum Vitae</span>
            <b className="ms-name">Jane Doe</b>
            <span className="ms-contact">
              Mobile: +1 415 555 0199 · E-mail: jane.doe@email.com
            </span>
          </div>
          <div className="ms-sec">
            <h4>About You</h4>
            <p>
              Product designer with 7 years shipping data-heavy B2B tools; led the
              design system adopted by 40+ engineers.
            </p>
          </div>
          <div className="ms-sec">
            <h4>Work Experience</h4>
            <p>
              <strong>03/2022 – Present</strong>
              <br />
              <strong>Senior Product Designer</strong>
              <br />
              Acme Corp, San Francisco, CA
            </p>
          </div>
          <div className="ms-sec">
            <h4>Education and Training</h4>
            <p>
              <strong>09/2015 – 06/2019</strong>
              <br />
              <strong>BA Interaction Design</strong>
              <br />
              University of Michigan, Ann Arbor, MI
            </p>
          </div>
          <div className="ms-sec">
            <h4>Digital Skills</h4>
            <p>Figma, Design Systems, Prototyping, User Research, HTML/CSS</p>
          </div>
        </>
      ) : (
        <>
          <div className="ms-head">
            <b className="ms-name">Jane Doe</b>
            <span className="ms-title">Senior Product Designer</span>
            <span className="ms-contact">
              San Francisco, CA · jane.doe@email.com · +1 415 555 0199
            </span>
          </div>
          <div className="ms-sec">
            <h4>Summary</h4>
            <p>
              Product designer with 7 years shipping data-heavy B2B tools; led the
              design system adopted by 40+ engineers.
            </p>
          </div>
          <div className="ms-sec">
            <h4>Work Experience</h4>
            <p>
              <strong>Senior Product Designer — Acme Corp</strong>
              <br />
              San Francisco, CA | Mar 2022 – Present
            </p>
            <div className="ms-lines">
              <i />
              <i />
            </div>
            <p className="ms-gap">
              <strong>Product Designer — Brightline Studio</strong>
              <br />
              Oakland, CA | Jun 2019 – Feb 2022
            </p>
          </div>
          <div className="ms-sec">
            <h4>Education</h4>
            <p>
              <strong>BA Interaction Design — University of Michigan</strong>
              <br />
              Ann Arbor, MI | 2015 – 2019
            </p>
          </div>
          <div className="ms-sec">
            <h4>Skills</h4>
            <p>
              Figma, Design Systems, Prototyping, User Research, HTML/CSS,
              Accessibility
            </p>
          </div>
        </>
      )}
    </div>
  );
}

const FAQS = [
  [
    "Is it really free?",
    "Yes — MIT-licensed open source. No accounts, no premium tier, no watermark, nothing to pay. The PDF, Word, LaTeX, HTML and text files are all yours the moment you click.",
  ],
  [
    "Where does my data go?",
    "Nowhere. Your resume autosaves to your browser's localStorage — there is no server to send it to. Clear all wipes it, and Export → Save backup gives you a .json copy you own.",
  ],
  [
    "Will ATS systems read my resume?",
    "That's the point of the app: single-column layout, standard fonts, recognised section headers, plain bullets and exact print margins. For forms that ask you to paste, Export → Copy as plain text gives you clean text — and the Job Keyword Match panel compares your resume with any job posting and flags the terms you are missing.",
  ],
  [
    "Which resume template should I pick?",
    "Classic and Minimal are safe defaults for any sector. Modern, Bold and Executive add a stronger visual voice; Compact fits long careers on one page; LaTeX suits research and academia; Europass follows the EU-standard structure for public-sector and institutional applications. Switch any time — your content stays put.",
  ],
  [
    "Can I get a Word or LaTeX file?",
    "Yes. Export → Word document (.docx) opens in Word, Google Docs or Pages. Export → LaTeX source (.tex) gives compilable LaTeX for pdflatex, separate from the LaTeX-look template. There is also a standalone .html and a .txt.",
  ],
  [
    "How is this different from paid resume builders?",
    "No paywall right before the download, no account wall, no “upgrade to remove the watermark”. Everything runs in your browser and the whole codebase is open for anyone to read, fork or self-host.",
  ],
];

export default function Landing({ onEnter }) {
  const [shared, setShared] = useState(false);
  const [demoName, setDemoName] = useState("");
  const [demoRole, setDemoRole] = useState("");

  useEffect(() => {
    const root = document.querySelector(".lp");
    if (!root) return undefined;
    const items = Array.from(root.querySelectorAll(".reveal"));
    if (
      items.length === 0 ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      items.forEach((el) => el.classList.add("in"));
      return undefined;
    }
    root.classList.add("reveal-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 }
    );
    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleShare = async () => {
    const url = window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(url);
      setShared(true);
      window.setTimeout(() => setShared(false), 2200);
    } catch {
      window.prompt("Copy this link and send it to a friend:", url);
    }
  };

  const shareLabel = shared ? "Link copied" : "Copy link to share";
  const displayName = demoName.trim() || "Jane Doe";
  const displayRole = demoRole.trim() || "Senior Product Designer";

  return (
    <div className="lp">
      <nav className="lp-nav">
        <div className="lp-inner lp-nav-inner">
          <button type="button" className="wordmark" onClick={() => onEnter()}>
            <span className="wordmark-mark" aria-hidden="true">
              CV
            </span>
            <span className="wordmark-text">CV Maker</span>
          </button>
          <span className="lp-nav-links">
            <a href="#lp-templates">Templates</a>
            <a href="#lp-how">How it works</a>
            <a href="#lp-ats">Why ATS-safe</a>
            <a href="#lp-faq">FAQ</a>
          </span>
          <span className="flex-1" />
          <button type="button" className="btn primary" onClick={() => onEnter()}>
            Open the builder
          </button>
        </div>
      </nav>

      <main>
        <section className="lp-hero">
          <div className="lp-inner lp-hero-grid">
            <div className="lp-hero-copy">
              <span className="lp-pill">
                <i aria-hidden="true" />
                Free · open source · no signup
              </span>
              <h1 className="lp-h1">
                A clean, ATS-friendly resume, built in your browser.
              </h1>
              <p className="lp-sub">
                Fill in your details, pick a template, and export an exact-margin
                PDF, Word or LaTeX file. No account, no watermark — your data
                never leaves this page.
              </p>
              <div className="lp-ctas">
                <button type="button" className="btn primary" onClick={() => onEnter()}>
                  Start building — free
                </button>
                <a className="btn" href="#lp-templates">
                  Browse the 9 templates
                </a>
              </div>
              <p className="lp-fineprint">
                No watermark · No paywall before the download · Nothing to cancel
              </p>
              <dl className="lp-stats">
                <div>
                  <dt>9</dt>
                  <dd>Templates</dd>
                </div>
                <div>
                  <dt>11</dt>
                  <dd>Sections</dd>
                </div>
                <div>
                  <dt>6</dt>
                  <dd>Export formats</dd>
                </div>
                <div>
                  <dt>0</dt>
                  <dd>Signups</dd>
                </div>
              </dl>
            </div>

            <div className="lp-window" role="group" aria-label="Live preview of the CV Maker builder">
              <div className="lp-window-bar">
                <span className="lp-window-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="lp-window-title">CV Maker — My resume</span>
                <span className="flex-1" />
                <span className="lp-window-score">
                  <i aria-hidden="true" /> ATS 8/8
                </span>
                <span className="lp-window-pdf" aria-hidden="true">
                  Download PDF
                </span>
              </div>
              <div className="lp-window-body">
                <div className="lp-window-form">
                  <p className="lp-window-hint">
                    Live demo — edit the first two fields and watch the resume
                    update.
                  </p>
                  <label className="lp-mini-field">
                    <span>Full name</span>
                    <input
                      type="text"
                      value={demoName}
                      onChange={(event) => setDemoName(event.target.value.slice(0, 26))}
                      placeholder="Jane Doe"
                      aria-label="Your name for the live demo resume"
                    />
                  </label>
                  <label className="lp-mini-field">
                    <span>Professional title</span>
                    <input
                      type="text"
                      value={demoRole}
                      onChange={(event) => setDemoRole(event.target.value.slice(0, 32))}
                      placeholder="Senior Product Designer"
                      aria-label="Your job title for the live demo resume"
                    />
                  </label>
                  <div className="lp-mini-ghost">
                    <span>Email</span>
                    <div>jane.doe@email.com</div>
                  </div>
                  <div className="lp-mini-ghost">
                    <span>Phone</span>
                    <div>+1 415 555 0199</div>
                  </div>
                  <div className="lp-mini-section">
                    <b>02</b> Summary <em>Complete</em>
                  </div>
                  <p className="lp-mini-text">
                    Product designer with 7 years shipping data-heavy B2B tools;
                    led the design system adopted by 40+ engineers.
                  </p>
                  <div className="lp-mini-section">
                    <b>03</b> Work experience <em>Complete</em>
                  </div>
                  <p className="lp-mini-text">Senior Product Designer — Acme Corp</p>
                </div>
                <div className="lp-window-proof">
                  <div className="lp-window-sheet">
                    <h3 key={displayName} className="lp-demo-name">
                      {displayName}
                    </h3>
                    <div key={displayRole} className="jt lp-demo-role">
                      {displayRole}
                    </div>
                    <div className="ct">
                      San Francisco, CA • +1 415 555 0199 • jane.doe@email.com •
                      janedoe.design
                    </div>
                    <div className="sh">Summary</div>
                    <p className="tx">
                      Product designer with 7 years shipping data-heavy B2B tools;
                      led the design system adopted by 40+ engineers.
                    </p>
                    <div className="sh">Work Experience</div>
                    <div className="jr">
                      <b>Senior Product Designer — Acme Corp</b>
                      <div className="m">San Francisco, CA | Mar 2022 – Present</div>
                      <ul>
                        <li>Redesigned the analytics suite; weekly usage up 34%.</li>
                        <li>Built the company design system used by 40+ engineers.</li>
                      </ul>
                    </div>
                    <div className="jr">
                      <b>Product Designer — Brightline Studio</b>
                      <div className="m">Oakland, CA | Jun 2019 – Feb 2022</div>
                      <ul>
                        <li>Shipped an onboarding flow now completing at 81%.</li>
                      </ul>
                    </div>
                    <div className="sh">Education</div>
                    <div className="jr">
                      <b>BA Interaction Design — University of Michigan</b>
                      <div className="m">Ann Arbor, MI | 2015 – 2019</div>
                    </div>
                    <div className="sh">Skills</div>
                    <p className="tx">
                      Figma, Design Systems, Prototyping, User Research, HTML/CSS
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="lp-section reveal" id="lp-templates">
          <div className="lp-inner">
            <div className="lp-section-head">
              <span className="lp-kicker">Templates</span>
              <h2 className="lp-h2">Nine templates. One clean structure.</h2>
              <p className="lp-lead">
                Every template is single-column, standard-font and ATS-parseable.
                Pick one to start in the builder with it selected — your content
                is never locked to a design.
              </p>
            </div>
            <div className="lp-tgrid">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="lp-tcard"
                  onClick={() => onEnter(t.id)}
                  title={`Use the ${t.name} template`}
                >
                  <span className="lp-tcard-canvas">
                    <MiniResume template={t} />
                  </span>
                  <span className="lp-tcard-row">
                    <span className="lp-tcard-name">{t.name}</span>
                    <span className="lp-tcard-use">Use template →</span>
                  </span>
                  <span className="lp-tcard-desc">
                    {t.blurb}
                    {t.group === "europass" ? " · Europass structure" : ""}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-section reveal" id="lp-how">
          <div className="lp-inner">
            <div className="lp-section-head">
              <span className="lp-kicker">How it works</span>
              <h2 className="lp-h2">Three steps. No setup.</h2>
              <p className="lp-lead">
                No tutorials, no account, no templates to fight. The preview and
                the checklist update as you type.
              </p>
            </div>
            <ol className="lp-steps">
              <li className="lp-step">
                <span className="lp-step-num">01</span>
                <h3>Fill in your details</h3>
                <p>
                  Eleven sections — contact, summary, experience, projects,
                  education, skills and more — each marking itself complete as you
                  go.
                </p>
              </li>
              <li className="lp-step">
                <span className="lp-step-num">02</span>
                <h3>Pick a template</h3>
                <p>
                  Nine ATS-safe designs from Classic and Minimal to Executive,
                  Bold, LaTeX and Europass, with an accent ink to match your
                  field.
                </p>
              </li>
              <li className="lp-step">
                <span className="lp-step-num">03</span>
                <h3>Export and apply</h3>
                <p>
                  Download a PDF with exact A4 margins, or take Word, LaTeX, HTML
                  or plain text — generated right here in your browser.
                </p>
              </li>
            </ol>
          </div>
        </section>

        <section className="lp-section reveal" id="lp-ats">
          <div className="lp-inner lp-ats-grid">
            <div className="lp-section-head">
              <span className="lp-kicker">Why ATS-safe</span>
              <h2 className="lp-h2">Built to pass the first screen.</h2>
              <p className="lp-lead">
                Applicant tracking systems reject before a human ever looks. The
                structure of every download is enforced by the app — not left to
                your discipline.
              </p>
            </div>
            <ul className="lp-checks">
              <li>
                <span className="lp-check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 6.5" />
                  </svg>
                </span>
                <div>
                  <h3>Single column, standard fonts</h3>
                  <p>
                    Arial, Georgia or Computer Modern, one column, plain bullets —
                    no tables, text boxes or images that parsers misread.
                  </p>
                </div>
              </li>
              <li>
                <span className="lp-check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 6.5" />
                  </svg>
                </span>
                <div>
                  <h3>Recognised section headings</h3>
                  <p>
                    Summary, Work Experience, Education, Skills — the headings an
                    ATS expects, with official Europass names in the Europass
                    template.
                  </p>
                </div>
              </li>
              <li>
                <span className="lp-check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 6.5" />
                  </svg>
                </span>
                <div>
                  <h3>Plain-text export</h3>
                  <p>
                    Copy the exact text when an application form asks you to
                    paste — clean lines and bullets intact.
                  </p>
                </div>
              </li>
              <li>
                <span className="lp-check" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12.5l4.5 4.5L19 6.5" />
                  </svg>
                </span>
                <div>
                  <h3>Live checks while you write</h3>
                  <p>
                    An ATS checklist, a job-description keyword matcher and a
                    one-page fit indicator show what to fix before you apply.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        <section className="lp-section reveal" id="lp-faq">
          <div className="lp-inner lp-faq-layout">
            <div className="lp-section-head">
              <span className="lp-kicker">FAQ</span>
              <h2 className="lp-h2">Straight answers.</h2>
              <p className="lp-lead">
                Everything people usually ask before their first download. Still
                unsure? The builder is free — try it, there is nothing to cancel.
              </p>
              <div className="lp-ctas">
                <button type="button" className="btn primary" onClick={() => onEnter()}>
                  Start building — free
                </button>
                <button type="button" className="btn" onClick={handleShare}>
                  {shareLabel}
                </button>
              </div>
            </div>
            <div className="lp-faq">
              {FAQS.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="lp-final reveal">
          <div className="lp-inner">
            <div className="lp-final-panel">
              <h2>Your next resume is a few minutes away.</h2>
              <p>
                Start blank or load the example. No account, no watermark, no
                “upgrade to download” — just a clean resume you can send today.
              </p>
              <div className="lp-ctas lp-ctas-center">
                <button type="button" className="btn on-dark" onClick={() => onEnter()}>
                  Start building — free
                </button>
                <button type="button" className="btn on-dark-ghost" onClick={handleShare}>
                  {shareLabel}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-inner lp-footer-inner">
          <span>CV Maker — free &amp; open-source resume builder</span>
          <span>MIT License · Your data stays in your browser</span>
        </div>
      </footer>
    </div>
  );
}
