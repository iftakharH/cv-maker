import { useEffect, useState } from "react";
import { TEMPLATES } from "../utils/templates.js";

function DemoSheet({ name, role }) {
  const displayName = name.trim() || "Jane Doe";
  const displayRole = role.trim() || "Senior Product Designer";

  return (
    <div className="lp-sheet">
      <h3 key={displayName} className="lp-sheet-name">
        {displayName}
      </h3>
      <div key={displayRole} className="jt lp-sheet-role">
        {displayRole}
      </div>
      <div className="ct">
        San Francisco, CA • +1 415 555 0199 • jane.doe@email.com • janedoe.design
      </div>
      <div className="sh">SUMMARY</div>
      <p className="tx">
        Product designer with 7 years shipping data-heavy B2B tools; led the design
        system adopted by 40+ engineers.
      </p>
      <div className="sh">WORK EXPERIENCE</div>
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
      <div className="sh">EDUCATION</div>
      <div className="jr">
        <b>BA Interaction Design — University of Michigan</b>
        <div className="m">Ann Arbor, MI | 2015 – 2019</div>
      </div>
      <div className="sh">SKILLS</div>
      <p className="tx">Figma, Design Systems, Prototyping, User Research, HTML/CSS</p>
      <div className="sh">LANGUAGES</div>
      <p className="tx">English — Native, Spanish — Professional (C1)</p>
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
    "That's the point of the app: single-column layout, standard fonts, recognised section headers, plain bullets and exact print margins. For forms that ask you to paste, Export → Copy as plain text gives you clean text — and the Job Keyword Match card compares your resume with any job posting and flags the terms you are missing.",
  ],
  [
    "Which resume template should I pick?",
    "Classic and Minimal are safe defaults for any sector. Modern, Bold and Executive add a stronger visual voice; Compact fits long careers on one page; LaTeX suits research and academia; Europass follows the EU-standard structure for public-sector and institutional applications. Switch any time — your content stays put.",
  ],
  [
    "Can I get a LaTeX or Word file?",
    "Yes. Export → Word document (.docx) opens in Word, Google Docs or Pages. Export → LaTeX source (.tex) gives compilable LaTeX for pdflatex, separate from the LaTeX-look template. There is also a standalone .html and a .txt.",
  ],
  [
    "How is this different from paid resume builders?",
    "No paywall right before the download, no account wall, no “upgrade to remove the watermark”. Everything runs in your browser and the whole codebase is open for anyone to read, fork or self-host.",
  ],
];

const RIBBON = [
  "FREE",
  "NO SIGNUP",
  "NO WATERMARK",
  "ATS-SAFE",
  "OPEN SOURCE",
  "9 TEMPLATES",
  "EUROPASS READY",
  "LATEX EXPORT",
  "NO PAYWALL",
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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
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

  const shareLabel = shared ? "Link copied — send it!" : "Copy link to share";

  return (
    <div className="lp">
      <nav className="lp-nav">
        <button type="button" className="wordmark" onClick={onEnter}>
          <span className="wordmark-mark" aria-hidden="true">
            CV
          </span>
          <span className="wordmark-text">CV Maker</span>
        </button>
        <span className="wordmark-tag">RESUME WORKS</span>
        <a href="#lp-how">How it works</a>
        <a href="#lp-templates">Templates</a>
        <a href="#lp-ats">Why it works</a>
        <a href="#lp-faq">FAQ</a>
        <span className="flex-1" />
        <button type="button" className="btn" onClick={onEnter}>
          Open the builder
          <span aria-hidden="true">→</span>
        </button>
      </nav>

      <main>
        <section className="lp-hero">
          <div className="lp-left">
            <span className="lp-eyebrow">PRINT-READY · PARSER-PROOF · FREE</span>
            <h1 className="lp-h1">
              A resume that reads right — <em>on paper</em> and to robots.
            </h1>
            <p className="lp-sub">
              Fill 11 numbered plates, watch the A4 proof update live, and export
              through an exact-margin print sheet. No signup, no watermark —
              everything stays in your browser.
            </p>
            <div className="lp-ctas">
              <button type="button" className="btn primary" onClick={onEnter}>
                Build my resume — free
                <span aria-hidden="true">→</span>
              </button>
              <a className="btn" href="#lp-templates">
                Browse the 9 templates
              </a>
            </div>
            <p className="lp-note">
              No watermark · No paywall before the download · Nothing to cancel
            </p>
            <div className="lp-stats">
              <span>
                <b>9</b> TEMPLATES
              </span>
              <span>
                <b>11</b> SECTIONS
              </span>
              <span>
                <b>6</b> EXPORT FORMATS
              </span>
              <span>
                <b>0</b> SIGNUPS
              </span>
            </div>
            <div className="lp-try">
              <span className="lp-try-label">TRY IT — TYPE AND WATCH THE PROOF</span>
              <div className="lp-try-fields">
                <input
                  type="text"
                  value={demoName}
                  onChange={(event) => setDemoName(event.target.value.slice(0, 26))}
                  placeholder="Your name"
                  aria-label="Your name for the live demo resume"
                />
                <input
                  type="text"
                  value={demoRole}
                  onChange={(event) => setDemoRole(event.target.value.slice(0, 32))}
                  placeholder="Your job title"
                  aria-label="Your job title for the live demo resume"
                />
              </div>
            </div>
          </div>

          <div className="lp-stage">
            <div className="lp-table" aria-hidden="true" />
            <span className="lp-cross lp-cross-1" aria-hidden="true" />
            <span className="lp-cross lp-cross-2" aria-hidden="true" />
            <span className="lp-tag blue lp-tag-live">LIVE PROOF</span>
            <span className="lp-tag ink lp-tag-sheet">SHEET 1 OF 1 · A4</span>
            <div className="lp-sheetwrap">
              <div className="lp-ruler" aria-hidden="true">
                {Array.from({ length: 41 }).map((_, i) => (
                  <i key={i} />
                ))}
              </div>
              <DemoSheet name={demoName} role={demoRole} />
              <span className="lp-crop tl" aria-hidden="true" />
              <span className="lp-crop tr" aria-hidden="true" />
              <span className="lp-crop bl" aria-hidden="true" />
              <span className="lp-crop br" aria-hidden="true" />
              <div className="lp-stamp" aria-hidden="true">
                <b>ATS 8/8</b>
                <small>VERIFIED</small>
              </div>
              <div className="lp-proofnote">
                <b>MARGINS 15 MM</b> · BAKED INTO THE SHEET
                <br />
                <b>FONTS</b> ARIAL / GEORGIA / COMPUTER MODERN
              </div>
            </div>
          </div>
        </section>

        <div className="lp-ribbon" aria-hidden="true">
          <div className="track">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="lp-ribbon-set">
                {RIBBON.map((item) => (
                  <span key={item} className="lp-ribbon-item">
                    <span>{item}</span>
                    <i>◆</i>
                  </span>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section className="lp-section reveal" id="lp-how">
          <span className="lp-kicker">HOW IT WORKS</span>
          <h2 className="lp-h2">
            Three steps, <span className="h2-mark">one sitting.</span>
          </h2>
          <p className="lp-lead">
            No tutorials, no templates to fight. Fill, pick, print — most people
            finish in under 20 minutes, with the checklist and live proof keeping
            them moving.
          </p>
          <div className="lp-steps">
            <div className="lp-step">
              <span className="n">01</span>
              <h3>Fill the numbered plates</h3>
              <p>
                Contact, summary, experience, projects, education, languages and
                more — each section stamps itself COMPLETE as you go.
              </p>
            </div>
            <div className="lp-step">
              <span className="n">02</span>
              <h3>Pick a template</h3>
              <p>
                Nine ATS-safe designs from Minimal to Europass, with an accent
                color to match. The proof updates as you type.
              </p>
            </div>
            <div className="lp-step">
              <span className="n">03</span>
              <h3>Export and apply</h3>
              <p>
                PDF with exact A4 margins, a live one-page height check, plus
                Word, LaTeX, HTML and plain text for application forms.
              </p>
            </div>
          </div>
        </section>

        <section className="lp-section reveal" id="lp-templates">
          <span className="lp-kicker">TEMPLATES</span>
          <h2 className="lp-h2">
            Nine templates. <span className="h2-blue">Every audience.</span>
          </h2>
          <p className="lp-lead">
            From airy Minimal and stately Executive to heavy Bold — plus the
            faithful Europass structure for EU applications and a LaTeX look for
            academia. All single-column and ATS-parseable, with an accent color
            picker.
          </p>
          <div className="lp-tgrid">
            {TEMPLATES.map((t) => (
              <div key={t.id} className="lp-tcard">
                <div
                  className={`tpl-spec f-${t.id} lp-tcard-spec`}
                  style={{ "--accent": t.tone }}
                  aria-hidden="true"
                >
                  <span className="s-name">Jane Doe</span>
                  <span className="s-rule" />
                  <span className="s-line" />
                  <span className="s-line" />
                </div>
                <div className="lp-tcard-row">
                  <span className="nm">{t.name}</span>
                  <span className="lp-tcard-group">
                    {t.group === "europass" ? "EUROPASS" : "STANDARD"}
                  </span>
                </div>
                <p className="desc">{t.blurb}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="lp-section reveal" id="lp-ats">
          <span className="lp-kicker">WHY IT WORKS</span>
          <h2 className="lp-h2">
            Built for the <span className="h2-blue">robots</span> that read first.
          </h2>
          <p className="lp-lead">
            Applicant Tracking Systems reject before a human ever looks. Every
            template here is engineered to be parsed cleanly.
          </p>
          <div className="lp-steps">
            <div className="lp-step tick">
              <span className="n">✓</span>
              <h3>Single column, always</h3>
              <p>
                No tables, no text boxes, no multi-column grids — the layout
                parsers misread the most.
              </p>
            </div>
            <div className="lp-step tick">
              <span className="n">✓</span>
              <h3>Standard fonts and headers</h3>
              <p>
                Arial, Georgia and Computer Modern only, with section names ATS
                recognizes — enforced by the templates, not by your discipline.
              </p>
            </div>
            <div className="lp-step tick">
              <span className="n">✓</span>
              <h3>Plain-text export</h3>
              <p>
                A one-click copy gives you the exact text to paste into online
                application forms, bullets intact.
              </p>
            </div>
          </div>
          <p className="lp-connector">
            Plain text, honest structure, exact margins — and you can check every
            rule yourself, because the whole codebase is open source.
          </p>
        </section>

        <section className="lp-section reveal" id="lp-faq">
          <div className="lp-faq-layout">
            <div className="lp-faq-intro">
              <span className="lp-kicker">FAQ</span>
              <h2 className="lp-h2">
                Straight <span className="h2-mark">answers.</span>
              </h2>
              <p className="lp-lead">
                Everything people usually ask before their first download. Still
                unsure? The builder is free — try it, there is nothing to cancel.
              </p>
              <div className="lp-ctas">
                <button type="button" className="btn primary" onClick={onEnter}>
                  Build my resume — free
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
          <div className="lp-final-copy">
            <span className="lp-kicker">ONE SITTING · ONE PAGE · ONE PDF</span>
            <h2>
              Your next resume is <span className="h2-final">20 minutes away.</span>
            </h2>
            <p>
              Start blank or load the example — the numbered plates, live ATS
              checklist, nine ATS-safe templates and exact-margin export do the
              rest. No account, no watermark, no “upgrade to download”.
            </p>
            <div className="lp-ctas">
              <button type="button" className="btn sun" onClick={onEnter}>
                Build my resume — free
              </button>
              <button type="button" className="btn" onClick={handleShare}>
                {shareLabel}
              </button>
            </div>
            <p className="lp-final-note">
              Know someone job hunting? Send them the link — CV Maker stays free
              for everyone.
            </p>
          </div>
        </section>
      </main>

      <footer className="lp-footer">
        <span>CV Maker — free &amp; open-source resume builder</span>
        <span className="flex-1" />
        <span className="mono">
          MIT LICENSE · DATA STAYS IN YOUR BROWSER · BUILT FOR EVERY SECTOR
        </span>
      </footer>
    </div>
  );
}
