# Product

## Platform

web

## Users

Primary: job seekers in any industry who need a resume that passes automated screening (ATS) and human review — students, career changers, and professionals applying online. They arrive without an account, often on a deadline, and may be non-technical. Secondary: the open-source community (contributors and forks).

## Product Purpose

A free, open-source resume builder that produces clean, single-column, ATS-parseable resumes in minutes. Everything runs in the browser: no login, no backend, no data collection. Success = a user produces a correct, complete resume (PDF plus plain text) in one sitting without frustration.

## Positioning

Privacy-first simplicity: an ATS-safe editor that runs entirely client-side — the resume never leaves the browser, and exports always match the live preview. No AI generation, no accounts, no paywalls; anyone can audit or fork it.

## Operating Context

Used during job application sprints; resumes are uploaded to ATS web forms or emailed. The site opens on a landing page; "Build my resume" enters the editor (also reachable at `#builder`). Users paste plain text into application forms and save PDFs through the browser print dialog. Data lives in localStorage only; "Clear all" deletes the active profile and JSON backups provide portability.

## Capabilities and Constraints

- Landing page (hero with live A4 proof, ink tape marquee, how-it-works, 9-template specimen grid, ATS rationale, FAQ index, closing band) → builder. Visual language is the Proof Sheet print studio (paper-white ground, ink rules and hairlines, squared corners, press red / riso blue / marker yellow spot inks, mono docket labels, crop marks and ruler ticks); the resume document itself stays plain standard-font stationery.
- Sections: Contact, Summary, Work Experience, Projects, Volunteer Experience, Education, Skills, Languages, Certifications, Awards & Honors, plus user-defined custom sections; every section has a show/hide toggle respected by preview and every export.
- Nine templates in two families — Standard (Classic, Minimal, Modern, Bold, Elegant, Executive, Compact, LaTeX with Computer Modern) and Europass (Personal Information, About You, Work Experience, Education and Training, Digital Skills, Language Skills with the five-skill CEFR self-assessment grid A1–C2; date-first entries; MM/YYYY dates converted automatically). The example resume fits one A4 page in every template.
- Job keyword matcher: paste a job description, extract key terms client-side and flag which are missing from the resume (stored per profile, never exported).
- Multiple resume profiles (create from current, rename, delete, switch).
- Repeatable entries with add / remove / duplicate / reorder; comma-tag skills; example resume (common English names, one A4 page).
- Autosave to localStorage on every change (`cv-maker-store-v2`, migrates legacy `cv-maker-resume-v1`).
- Exports via an Export dropdown: PDF (browser print-to-PDF, A4, 15 mm baked margins), copy plain text, `.txt`, Word `.docx` (generated client-side from a hand-written OOXML + stored ZIP), LaTeX `.tex`, standalone `.html`, `.json` backup save/load (load confirms before overwriting).
- Live ATS readiness checklist with a next-best-step nudge (one prioritized action that scrolls to and focuses the right field) and confetti when a profile first reaches 8/8 READY; live one-page fit indicator (exact millimetres over A4); job keyword matcher; section navigator rail with completeness dots; first-run welcome card; SAVED tick on autosave; mobile Edit/Preview toggle; landing try-it demo (visitor types a name and role into the demo CV); confetti + toast on export.
- Hard constraints (binding): 100% client-side — no backend, database, accounts, or tracking; resume output stays ATS-parseable: single column, standard fonts, recognised section headers (Europass names inside the Europass template), plain bullets, no images or tables; static site deployable free (Vercel / Netlify / GitHub Pages).

## Brand Commitments

Name: "CV Maker" (header and document title). MIT License; positioned as a community project. The existing open-source, no-cost promise is binding.

## Evidence on Hand

No testimonials, usage metrics, or case studies exist; nothing may be fabricated. The app itself (this repository) is the only evidence.

## Product Principles

1. Privacy is the product: data stays local, exports match the preview.
2. ATS-safety is non-negotiable in any resume output.
3. Zero friction: no signup, no setup, useful within seconds.
4. Honest and simple: no invented claims, no dark patterns, no upsells.

## Accessibility & Inclusion

Standard web accessibility: keyboard-operable forms, visible focus states, labeled inputs, readable contrast; usable on mobile with a stacked layout.
