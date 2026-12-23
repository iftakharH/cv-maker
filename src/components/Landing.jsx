import { useEffect, useState } from "react";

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
      <div className="ct">San Francisco, CA • +1 415 555 0199 • jane.doe@email.com</div>
      <div className="sh">SUMMARY</div>
      <p className="tx">Product designer with 7 years shipping data-heavy B2B tools; led the design system adopted by 40+ engineers.</p>
      <div className="sh">WORK EXPERIENCE</div>
      <div className="jr">
        <b>Senior Product Designer — Acme Corp</b>
        <div className="m">San Francisco | Mar 2022 – Present</div>
        <ul>
          <li>Redesigned the analytics suite; weekly usage up 34%.</li>
          <li>Built the company design system used by 40+ engineers.</li>
        </ul>
      </div>
      <div className="sh">EDUCATION</div>
      <div className="jr">
        <b>BA Interaction Design — University of Michigan</b>
        <div className="m">Ann Arbor, MI | 2015 – 2019</div>
      </div>
      <div className="sh">SKILLS</div>
      <p className="tx">Figma, Design Systems, Prototyping, User Research, HTML/CSS, Accessibility</p>
      <div className="sh">LANGUAGES</div>
      <p className="tx">English — Native, Spanish — Professional (C1)</p>
    </div>
  );
}

const TEMPLATES = [
  { id: 0, name: "Classic", desc: "The timeless standard — bold headers, clean rules.", color: "#2743E3" },
  { id: 1, name: "Modern", desc: "Accent-tinted name and section headers.", color: "#FF5A3C" },
  { id: 2, name: "Elegant", desc: "Serif, letterspaced caps — refined and formal.", color: "#FFC93C" },
  { id: 3, name: "Compact", desc: "Dense spacing for senior, long careers.", color: "#0A7A3D" },
  { id: 4, name: "LaTeX", desc: "Computer Modern academic look, straight out of a paper.", color: "#7C3AED" },
  { id: 5, name: "Europass", desc: "The EU-standard structure, for Europass portals.", color: "#111111" },
];

const FAQS = [
  [
    "Is it really free?",
    "Yes — MIT-licensed open source. No accounts, no premium tier, no watermark, nothing to pay. The PDF, LaTeX, HTML and text files are all yours the moment you click.",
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
    "Can I get a LaTeX file?",
    "Yes — Export → LaTeX source (.tex) gives compilable LaTeX for pdflatex, separate from the LaTeX-look template. There is also a standalone .html and a .txt.",
  ],
  [
    "How is this different from paid resume builders?",
    "No paywall right before the download, no account wall, no “upgrade to remove the watermark”. Everything runs in your browser and the whole codebase is open for anyone to read, fork or self-host.",
  ],
  [
    "Does it work for my sector?",
    "Templates and sections cover every field: 11 section types from projects to publications, custom sections for anything else, and Europass for EU public-sector applications.",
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
          CV <i>Maker</i>
        </button>
        <a href="#lp-how">How it works</a>
        <a href="#lp-templates">Templates</a>
        <a href="#lp-ats">Why it works</a>
        <a href="#lp-faq">FAQ</a>
        <span className="flex-1" />
        <button type="button" className="btn" onClick={onEnter}>
          Open the builder
        </button>
      </nav>

      <main>
        <section className="lp-hero">
          <div className="lp-left">
            <h1 className="lp-h1">
              Resumes that <span className="u">robots</span> <span className="blue">love.</span>
            </h1>
            <p className="lp-sub">
              Fill 11 smart sections, pick one of six ATS-safe templates, and hit
              download. Free, open-source, no account — your resume never leaves
              your browser.
            </p>
            <p className="lp-note">
              No watermark. No paywall right before the download. Nothing to cancel.
            </p>
            <div className="lp-ctas">
              <button type="button" className="btn primary" onClick={onEnter}>
                Build my resume — free
              </button>
              <a className="btn" href="#lp-templates">
                See the templates
              </a>
            </div>
            <div className="lp-trust">
              <span className="lp-chip">No signup</span>
              <span className="lp-chip">Autosaves locally</span>
              <span className="lp-chip">PDF · DOCX · LaTeX · HTML · TXT</span>
              <span className="lp-chip">Live ATS checklist</span>
            </div>
            <div className="lp-try">
              <span className="lp-try-label">TRY IT — TYPE AND WATCH THE CV</span>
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
            <div className="lp-block lp-b2" />
            <div className="lp-block lp-b1" />
            <span className="lp-badge">100%<br />PRIVATE</span>
            <div className="lp-sheetwrap">
              <DemoSheet name={demoName} role={demoRole} />
            </div>
            <div className="lp-stickers">
              <span className="lp-sticker">ATS 8/8 ✓</span>
              <span className="lp-sticker g">PDF READY</span>
            </div>
          </div>
        </section>

        <div className="lp-ribbon" aria-hidden="true">
          <div className="track">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} style={{ display: "inline-flex", gap: 34 }}>
                <span>FREE</span><span>•</span><span>NO SIGNUP</span><span>•</span>
                <span>NO WATERMARK</span><span>•</span><span>ATS-SAFE</span><span>•</span>
                <span>OPEN SOURCE</span><span>•</span><span>6 TEMPLATES</span><span>•</span>
                <span>EUROPASS READY</span><span>•</span><span>LATEX EXPORT</span><span>•</span>
                <span>NO PAYWALL</span><span>•</span>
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
            No tutorials, no templates to fight. Fill, pick, export — most people
            finish in under 20 minutes, with the checklist and live preview keeping
            them moving.
          </p>
          <div className="lp-steps">
            <div className="lp-step">
              <span className="n">1</span>
              <h3>Fill the numbered plates</h3>
              <p>
                Contact, summary, experience, projects, education, languages and
                more — each section stamps itself COMPLETE as you go.
              </p>
            </div>
            <div className="lp-step">
              <span className="n">2</span>
              <h3>Pick a template</h3>
              <p>
                Six ATS-safe designs from Classic to Europass, with an accent
                color to match. The preview updates as you type.
              </p>
            </div>
            <div className="lp-step">
              <span className="n">3</span>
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
            Six templates. <span className="h2-blue">Every audience.</span>
          </h2>
          <p className="lp-lead">
            Standard templates for every sector, a faithful Europass structure
            for EU-standard applications, and a LaTeX look for academia — all
            single-column and ATS-parseable, with an accent color picker.
          </p>
          <div className="lp-tgrid">
            {TEMPLATES.map((t) => (
              <div key={t.id} className="lp-tcard">
                <div className="nm">{t.name}</div>
                <p className="desc">{t.desc}</p>
                <div className="bar" style={{ background: t.color }} />
                <div className="ln" />
                <div className="ln" style={{ width: "62%" }} />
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
            <div className="lp-step">
              <span className="n">✓</span>
              <h3>Single column, always</h3>
              <p>
                No tables, no text boxes, no multi-column grids — the layout
                parsers misread the most.
              </p>
            </div>
            <div className="lp-step">
              <span className="n">✓</span>
              <h3>Standard fonts and headers</h3>
              <p>
                Arial and Georgia only, with section names ATS recognises —
                enforced by the templates, not by your discipline.
              </p>
            </div>
            <div className="lp-step">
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
              Start blank or load the example — the numbered sections, live ATS
              checklist and exact-margin export do the rest. No account, no
              watermark, no “upgrade to download”.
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
        <span className="mono">MIT LICENSE · DATA STAYS IN YOUR BROWSER · BUILT FOR EVERY SECTOR</span>
      </footer>
    </div>
  );
}
