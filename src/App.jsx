import { useState, useRef, useEffect } from "react";
import Landing from "./components/Landing.jsx";
import ResumeForm from "./components/ResumeForm.jsx";
import ResumePreview from "./components/ResumePreview.jsx";
import ATSChecklist from "./components/ATSChecklist.jsx";
import KeywordMatcher from "./components/KeywordMatcher.jsx";
import WelcomeCard from "./components/WelcomeCard.jsx";
import SectionNav from "./components/SectionNav.jsx";
import TemplatePicker from "./components/TemplatePicker.jsx";
import Icon from "./components/Icon.jsx";
import useLocalStorageState from "./hooks/useLocalStorageState.js";
import exportPlainText from "./utils/exportPlainText.js";
import exportLatex from "./utils/exportLatex.js";
import exportHtml from "./utils/exportHtml.js";
import exportDocx from "./utils/exportDocx.js";
import sampleResume from "./utils/sampleResume.js";
import confetti from "./utils/confetti.js";
import { atsScore } from "./utils/atsScore.js";
import { hasContent } from "./utils/sectionLevel.js";

const STORE_KEY = "cv-maker-store-v2";
const LEGACY_KEY = "cv-maker-resume-v1";
const DEFAULT_DESIGN = { template: "classic", accent: "#000000", hiddenSections: [] };

function makeId() {
  return typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

const blankResume = () => ({
  contact: {
    fullName: "",
    title: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    website: "",
  },
  summary: "",
  skills: "",
  experience: [],
  projects: [],
  volunteer: [],
  education: [],
  languages: [],
  certifications: [],
  awards: [],
  customSections: [],
  jobDescription: "",
  design: DEFAULT_DESIGN,
});

function normalizeDesign(data) {
  const d = (data && data.design) || {};
  return {
    ...data,
    jobDescription: typeof data.jobDescription === "string" ? data.jobDescription : "",
    design: {
      template: d.template || "classic",
      accent: d.accent || "#000000",
      hiddenSections: Array.isArray(d.hiddenSections) ? d.hiddenSections : [],
    },
  };
}

function defaultStore() {
  try {
    const legacy = window.localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const parsed = JSON.parse(legacy);
      if (parsed && typeof parsed === "object" && parsed.contact) {
        const id = makeId();
        return {
          profiles: [{ id, name: "My resume", data: normalizeDesign(parsed) }],
          activeId: id,
        };
      }
    }
  } catch {
    /* legacy data unreadable — start fresh */
  }
  const id = makeId();
  return {
    profiles: [{ id, name: "My resume", data: blankResume() }],
    activeId: id,
  };
}

function resumeHasContent(resume) {
  const c = resume.contact || {};
  const lists = [
    "experience",
    "projects",
    "volunteer",
    "education",
    "languages",
    "certifications",
    "awards",
  ];
  return Boolean(
    String(c.fullName || "").trim() ||
      String(resume.summary || "").trim() ||
      String(resume.skills || "").trim() ||
      lists.some((key) => (resume[key] || []).some(hasContent)) ||
      (resume.customSections || []).length > 0
  );
}

async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(textarea);
    return ok;
  }
}

function downloadFile(name, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function fileNameFor(resume) {
  const name = String((resume.contact || {}).fullName || "")
    .trim()
    .replace(/[^\w-]+/g, "_")
    .replace(/^_+|_+$/g, "");
  return name || "resume";
}

export default function App() {
  const [store, setStore] = useLocalStorageState(STORE_KEY, defaultStore);
  const [view, setViewState] = useState(() =>
    window.location.hash === "#builder" ? "builder" : "landing"
  );
  const [copyState, setCopyState] = useState("idle");
  const [openMenu, setOpenMenu] = useState(null); // null | "profile" | "export"
  const [toast, setToast] = useState("");
  const [mobilePane, setMobilePane] = useState("edit"); // edit | preview (small screens)
  const [welcomeDismissed, setWelcomeDismissed] = useState(false);
  const [savedTick, setSavedTick] = useState(0);
  const toastTimer = useRef(null);
  const fileRef = useRef(null);
  const bandRef = useRef(null);
  const lastDataRef = useRef(null);
  const celebrateRef = useRef(null);

  const profiles = store.profiles || [];
  const activeId = store.activeId || (profiles[0] && profiles[0].id);
  const activeIndex = profiles.findIndex((p) => p.id === activeId);
  const active = profiles[activeIndex] || profiles[0];
  const resume = active ? normalizeDesign(active.data) : blankResume();
  const design = resume.design;
  const score = atsScore(resume, design.hiddenSections);

  const setView = (next) => {
    setViewState(next);
    window.history.replaceState(
      null,
      "",
      next === "builder" ? "#builder" : window.location.pathname + window.location.search
    );
  };

  /* Band height → CSS var so the sticky preview always clears the header */
  useEffect(() => {
    if (view !== "builder") return undefined;
    const el = bandRef.current;
    if (!el) return undefined;
    const apply = () =>
      document.documentElement.style.setProperty("--band-h", `${el.offsetHeight}px`);
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(el);
    return () => observer.disconnect();
  }, [view]);

  /* Header menus: close on outside click + Escape */
  useEffect(() => {
    if (!openMenu) return undefined;
    const onDown = (event) => {
      const target = event.target;
      if (!(target instanceof Element) || !target.closest(".menu-wrap")) {
        setOpenMenu(null);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  const showToast = (text) => {
    setToast(text);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(""), 2600);
  };

  /* Autosave feedback: a small SAVED tick flashes once edits settle */
  useEffect(() => {
    const data = active ? active.data : null;
    if (view !== "builder") {
      lastDataRef.current = data;
      return undefined;
    }
    if (lastDataRef.current === null || lastDataRef.current === data) {
      lastDataRef.current = data;
      return undefined;
    }
    lastDataRef.current = data;
    const timer = window.setTimeout(() => setSavedTick((n) => n + 1), 350);
    return () => window.clearTimeout(timer);
  }, [active ? active.data : null, view]);

  /* Celebrate the first time this profile reaches 8/8 READY */
  useEffect(() => {
    const prev = celebrateRef.current;
    if (!prev) {
      celebrateRef.current = { complete: score.complete, profile: activeId };
      return;
    }
    if (
      view === "builder" &&
      prev.profile === activeId &&
      !prev.complete &&
      score.complete
    ) {
      confetti();
      showToast("8/8 — ATS READY! Every check passed. Export when you're ready.");
    }
    celebrateRef.current = { complete: score.complete, profile: activeId };
  }, [score.complete, activeId, view]);

  const goToSection = (key) => {
    const el = document.getElementById(`plate-${key}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      const target =
        el.querySelector("input:not([type=file]):not([type=checkbox]), textarea, select") ||
        el.querySelector("button.addbtn");
      if (target) target.focus({ preventScroll: true });
    }, 380);
  };

  const showWelcome = !resumeHasContent(resume) && !welcomeDismissed;

  const setResume = (data) => {
    setStore({
      profiles: profiles.map((p, i) => (i === activeIndex ? { ...p, data } : p)),
      activeId,
    });
  };

  /* ---------- profile management ---------- */

  const switchProfile = (id) => {
    setOpenMenu(null);
    if (id === activeId) return;
    const next = profiles.find((p) => p.id === id);
    setStore({ profiles, activeId: id });
    if (next) showToast(`Switched to “${next.name}”.`);
  };

  const addProfile = () => {
    setOpenMenu(null);
    const suggested = `Resume ${profiles.length + 1}`;
    const name = window.prompt("Name the new profile (it copies your current resume):", suggested);
    if (name === null) return;
    const finalName = name.trim() || suggested;
    const id = makeId();
    setStore({
      profiles: [
        ...profiles,
        { id, name: finalName, data: normalizeDesign(resume) },
      ],
      activeId: id,
    });
    showToast(`Profile “${finalName}” created from this resume.`);
  };

  const renameProfile = () => {
    setOpenMenu(null);
    const name = window.prompt("Rename this profile:", active.name);
    if (name === null || !name.trim()) return;
    setStore({
      profiles: profiles.map((p) => (p.id === activeId ? { ...p, name: name.trim() } : p)),
      activeId,
    });
    showToast(`Profile renamed to “${name.trim()}”.`);
  };

  const deleteProfile = () => {
    setOpenMenu(null);
    if (
      !window.confirm(
        `Delete the profile "${active.name}" and its resume data? This cannot be undone.`
      )
    ) {
      return;
    }
    const rest = profiles.filter((p) => p.id !== activeId);
    if (rest.length === 0) {
      const id = makeId();
      setStore({
        profiles: [{ id, name: "My resume", data: blankResume() }],
        activeId: id,
      });
    } else {
      setStore({ profiles: rest, activeId: rest[0].id });
    }
    showToast(`Profile “${active.name}” deleted.`);
  };

  /* ---------- actions ---------- */

  const afterMenu = (fn) => () => {
    setOpenMenu(null);
    fn();
  };

  const handleDownloadPdf = () => {
    confetti();
    window.print();
  };

  const handleLoadExample = () => {
    if (
      resumeHasContent(resume) &&
      !window.confirm(
        "Replace the current resume with the example? Your current version will be overwritten."
      )
    ) {
      return;
    }
    setResume(sampleResume());
    showToast("Example resume loaded — tweak it or hit Clear all to start fresh.");
  };

  const handleCopy = async () => {
    const ok = await copyToClipboard(exportPlainText(resume));
    setCopyState(ok ? "ok" : "fail");
    showToast(
      ok
        ? "Plain-text resume copied to your clipboard."
        : "Copy failed — use “Plain text (.txt)” from the Export menu instead."
    );
    window.setTimeout(() => setCopyState("idle"), 2000);
  };

  const handleDownloadTxt = () => {
    downloadFile(
      `${fileNameFor(resume)}.txt`,
      exportPlainText(resume),
      "text/plain;charset=utf-8"
    );
    showToast(`Downloaded ${fileNameFor(resume)}.txt`);
  };

  const handleTex = () => {
    downloadFile(`${fileNameFor(resume)}.tex`, exportLatex(resume), "text/x-tex;charset=utf-8");
    showToast(`Downloaded ${fileNameFor(resume)}.tex — compile with pdflatex.`);
  };

  const handleHtml = () => {
    downloadFile(`${fileNameFor(resume)}.html`, exportHtml(resume), "text/html;charset=utf-8");
    showToast(`Downloaded ${fileNameFor(resume)}.html — open or print in any browser.`);
  };

  const handleDocx = () => {
    downloadFile(
      `${fileNameFor(resume)}.docx`,
      exportDocx(resume),
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    showToast(`Downloaded ${fileNameFor(resume)}.docx — opens in Word, Google Docs or Pages.`);
  };

  const handleSaveJson = () => {
    const payload = {
      app: "cv-maker",
      version: 2,
      savedAt: new Date().toISOString(),
      resume,
    };
    downloadFile(
      `${fileNameFor(resume)}-backup.json`,
      JSON.stringify(payload, null, 2),
      "application/json"
    );
    showToast("Backup saved (.json) — load it any time from the Export menu.");
  };

  const handleJsonFile = (event) => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        const data = parsed && typeof parsed === "object" && parsed.resume ? parsed.resume : parsed;
        if (
          !data ||
          typeof data !== "object" ||
          !data.contact ||
          typeof data.contact !== "object"
        ) {
          window.alert("That file is not a CV Maker backup — it is missing the contact section.");
          return;
        }
        if (
          resumeHasContent(resume) &&
          !window.confirm(
            "Replace the current profile's resume with this backup? Your current content will be overwritten."
          )
        ) {
          return;
        }
        setResume(normalizeDesign(data));
        showToast("Backup loaded into this profile.");
      } catch {
        window.alert("That file could not be read as JSON. Choose a backup downloaded from CV Maker.");
      }
    };
    reader.readAsText(file);
    event.target.value = "";
  };

  const handleClear = () => {
    if (
      window.confirm(
        "This will permanently delete all resume data in this profile and start over. Continue?"
      )
    ) {
      setResume(blankResume());
      showToast("Profile cleared — blank resume ready.");
    }
  };

  if (view === "landing") {
    return (
      <Landing
        onEnter={(templateId) => {
          if (templateId && design.template !== templateId) {
            setResume({ ...resume, design: { ...design, template: templateId } });
          }
          setView("builder");
        }}
      />
    );
  }

  return (
    <div className="app-shell flex min-h-screen flex-col">
      <header className="band no-print" ref={bandRef}>
        <div className="band-inner">
          <button
            type="button"
            className="wordmark"
            onClick={() => setView("landing")}
            title="Back to the landing page"
          >
            <span className="wordmark-mark" aria-hidden="true">
              CV
            </span>
            <span className="wordmark-text">CV Maker</span>
          </button>
          <span className="band-divider" aria-hidden="true" />

          <div className="menu-wrap">
            <button
              type="button"
              className="profile-btn"
              aria-haspopup="menu"
              aria-expanded={openMenu === "profile"}
              onClick={() => setOpenMenu(openMenu === "profile" ? null : "profile")}
              title="Switch, create or manage resume profiles"
            >
              <span className="profile-name">{active.name}</span>
              <Icon name="down" size={14} className={openMenu === "profile" ? "chev-up" : ""} />
            </button>
            {openMenu === "profile" && (
              <div className="pop-menu profile-menu" role="menu" aria-label="Resume profiles">
                <div className="menu-label" role="presentation">Profiles</div>
                {profiles.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={p.id === activeId}
                    className="menu-item"
                    onClick={() => switchProfile(p.id)}
                  >
                    <span className="profile-check">
                      {p.id === activeId ? <Icon name="check" size={14} /> : null}
                    </span>
                    <span className="mi-text">
                      <span className="mi-title">{p.name}</span>
                    </span>
                  </button>
                ))}
                <hr className="menu-divider" />
                <button type="button" role="menuitem" className="menu-item" onClick={addProfile}>
                  <Icon name="plus" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">New profile</span>
                    <span className="mi-sub">Copies your current resume</span>
                  </span>
                </button>
                <button type="button" role="menuitem" className="menu-item" onClick={renameProfile}>
                  <Icon name="pen" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">Rename this profile</span>
                  </span>
                </button>
                <button type="button" role="menuitem" className="menu-item" onClick={deleteProfile}>
                  <Icon name="x" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">Delete this profile</span>
                    <span className="mi-sub">Removes its resume data</span>
                  </span>
                </button>
              </div>
            )}
          </div>

          <span className="flex-1" />
          <span className={`band-readout ${score.complete ? "ready" : ""}`}>
            <i aria-hidden="true" />
            ATS <b>{score.passed}/{score.total}</b>
            {score.complete ? " · Ready" : " · In progress"}
          </span>
          <button type="button" className="btn ghost" onClick={handleLoadExample}>
            Load example
          </button>
          <button type="button" className="btn ghost" onClick={handleClear}>
            Clear all
          </button>

          <div className="menu-wrap">
            <button
              type="button"
              className="btn"
              aria-haspopup="menu"
              aria-expanded={openMenu === "export"}
              onClick={() => setOpenMenu(openMenu === "export" ? null : "export")}
            >
              Export
              <Icon name="down" size={14} className={openMenu === "export" ? "chev-up" : ""} />
            </button>
            {openMenu === "export" && (
              <div className="pop-menu" role="menu" aria-label="Export and backup">
                <div className="menu-label" role="presentation">Export</div>
                <button type="button" role="menuitem" className="menu-item" onClick={afterMenu(handleDownloadPdf)}>
                  <Icon name="file" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">Download PDF</span>
                    <span className="mi-sub">Print dialog → Save as PDF · A4 · 100% scale</span>
                  </span>
                </button>
                <button type="button" role="menuitem" className="menu-item" onClick={afterMenu(handleCopy)}>
                  <Icon name="dup" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">{copyState === "ok" ? "Copied!" : "Copy as plain text"}</span>
                    <span className="mi-sub">For pasting into ATS application forms</span>
                  </span>
                </button>
                <button type="button" role="menuitem" className="menu-item" onClick={afterMenu(handleDownloadTxt)}>
                  <Icon name="doc" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">Plain text (.txt)</span>
                    <span className="mi-sub">Same text as a file</span>
                  </span>
                </button>
                <button type="button" role="menuitem" className="menu-item" onClick={afterMenu(handleDocx)}>
                  <Icon name="doc" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">Word document (.docx)</span>
                    <span className="mi-sub">Editable in Word, Google Docs or Pages</span>
                  </span>
                </button>
                <button type="button" role="menuitem" className="menu-item" onClick={afterMenu(handleTex)}>
                  <Icon name="code" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">LaTeX source (.tex)</span>
                    <span className="mi-sub">Compiles with pdflatex</span>
                  </span>
                </button>
                <button type="button" role="menuitem" className="menu-item" onClick={afterMenu(handleHtml)}>
                  <Icon name="code" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">Web page (.html)</span>
                    <span className="mi-sub">Standalone, printable file</span>
                  </span>
                </button>
                <hr className="menu-divider" />
                <div className="menu-label" role="presentation">Backup</div>
                <button type="button" role="menuitem" className="menu-item" onClick={afterMenu(handleSaveJson)}>
                  <Icon name="download" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">Save backup (.json)</span>
                    <span className="mi-sub">This profile's data</span>
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="menu-item"
                  onClick={afterMenu(() => fileRef.current && fileRef.current.click())}
                >
                  <Icon name="upload" size={16} />
                  <span className="mi-text">
                    <span className="mi-title">Load backup (.json)</span>
                    <span className="mi-sub">Replaces this profile — asks first</span>
                  </span>
                </button>
                <p className="menu-note">
                  PDF export: A4 · 100% scale · margins none · headers and footers
                  off
                </p>
              </div>
            )}
          </div>

          <button
            type="button"
            className="btn primary"
            onClick={handleDownloadPdf}
            title="In the print dialog choose 'Save as PDF', A4, 100% scale, margins: None, headers and footers off"
          >
            Download PDF
          </button>
          <input
            ref={fileRef}
            type="file"
            accept=".json,application/json"
            style={{ display: "none" }}
            onChange={handleJsonFile}
            aria-hidden="true"
            tabIndex={-1}
          />
        </div>
      </header>

      <main
        className={`app-main mx-auto grid w-full flex-1 grid-cols-1 ${
          mobilePane === "preview" ? "pane-preview" : "pane-edit"
        }`}
      >
        <div className="pane-toggle no-print" role="tablist" aria-label="Switch between editing and preview">
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === "edit"}
            className={mobilePane === "edit" ? "on" : ""}
            onClick={() => setMobilePane("edit")}
          >
            <Icon name="pen" size={14} />
            Edit
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === "preview"}
            className={mobilePane === "preview" ? "on" : ""}
            onClick={() => setMobilePane("preview")}
          >
            <Icon name="eyeOpen" size={14} />
            Preview
          </button>
        </div>

        <div className="editor-col no-print min-w-0 space-y-5">
          {showWelcome && (
            <WelcomeCard
              onExample={handleLoadExample}
              onBlank={() => {
                setWelcomeDismissed(true);
                goToSection("contact");
              }}
            />
          )}
          <ATSChecklist resume={resume} onGo={goToSection} />
          <KeywordMatcher
            resume={resume}
            onChange={(patch) => setResume({ ...resume, ...patch })}
          />
          <div className="editor-pane no-print min-w-0 space-y-5">
            <SectionNav resume={resume} />
            <ResumeForm resume={resume} onChange={setResume} />
          </div>
        </div>

        <div className="preview-pane min-w-0 space-y-3">
          <TemplatePicker
            design={design}
            onChange={(patch) => setResume({ ...resume, design: { ...design, ...patch } })}
          />
          <div className="preview-stage pb-2">
            <ResumePreview resume={resume} />
          </div>
        </div>
      </main>

      <footer className="app-footer no-print">
        <div className="app-footer-inner">
          <span>CV Maker — free &amp; open-source resume builder</span>
          <span>MIT License · Your data never leaves this browser</span>
        </div>
      </footer>

      {savedTick > 0 && (
        <div className="saved-tick no-print" key={savedTick} role="status" aria-live="polite">
          <Icon name="check" size={12} /> SAVED
        </div>
      )}

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
}
