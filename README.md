# CV Maker — Free & Open-Source ATS-Friendly Resume Builder

Build a clean, single-column, ATS-parseable resume in minutes — entirely in your browser. No sign-up, no server, no data collection. Your resume is autosaved locally and never leaves your device.

## Features

- **Document-first interface** — a calm workspace where the resume is the hero: warm-white canvas, white cards with hairline borders, one type family and one ink-blue accent
- Landing page with a **live demo window** — type your name and job title in the demo form and watch the resume sheet update — plus a gallery of the 9 templates rendered as real miniature resumes (click one to open the builder with that template selected) and a one-click share button
- Live side-by-side form and true-A4 resume preview, scaled proportionally to match the printed page (stacked on mobile, with an **Edit / Preview toggle** bar on phones)
- **Section navigator rail** — jump to any of the 11 plates and see completeness marks at a glance
- **Next-step nudge** — the ATS checklist highlights one next best action with a "Go to section" jump, and celebrates the first time you reach 8/8 READY
- **First-run welcome card** — start blank or load the one-page example; a SAVED tick confirms autosave as you type
- **9 resume templates in two families:**
  - *Standard:* Classic, Minimal (airy hairlines), Modern (accent headers), Bold (heavy headline + accent rules), Elegant (serif), Executive (centered serif), Compact (dense), **LaTeX** (real Computer Modern typeface)
  - *Europass:* the EU-standard **Europass** structure — Curriculum Vitae title, personal-information block, date-first entries, "Education and Training", "Language Skills" with the **five-skill CEFR self-assessment grid** (Listening, Reading, Spoken interaction, Spoken production, Writing — A1 to C2)
  - All single-column and ATS-parseable, with an accent-color picker (5 colors, black default)
- **Job keyword matcher** — paste a job description to see which key terms your resume already covers and which are missing (runs entirely in your browser; never leaves the page)
- **Full export suite:** PDF (print dialog), plain-text copy + `.txt`, **Word `.docx`** (built in the browser, no libraries), **compilable LaTeX `.tex`**, standalone **`.html`**, and **`.json` save/load backups**
- **One-page indicator** — the preview shows live whether your resume fits one A4 page, or exactly how many millimetres over it is
- Sections: Contact Info, Summary, Work Experience, Projects, Volunteer Experience, Education, Skills, Languages, Certifications, Awards & Honors
- Custom sections for publications, memberships, interests, conferences, or any field-specific content
- **Multiple resume profiles** — keep several resume variants side by side and switch between them
- **Section show/hide toggles** — hide any filled section from the resume and all exports
- Add / remove / duplicate / reorder entries with a click
- Autosave to your browser's localStorage — a refresh never loses your work
- **Clear all / Start over** with a confirmation prompt
- Live **ATS readiness checklist** that flags common issues as you type

## Why it's ATS-friendly

Applicant Tracking Systems (ATS) parse resumes best when they are structurally simple. This project enforces that by design:

- **Single column** — no tables, grids, or text boxes for layout
- **Standard fonts only** — Arial / Georgia / Computer Modern in the resume output
- **No images, icons, graphics, or headshots** in the resume
- **Recognised section headers** — Summary, Work Experience, Education, Skills, Certifications (the Europass template uses the official Europass section names)
- **Plain • bullets** for achievements, not custom icons
- **Reverse-chronological** entries (reorder anytime with the ↑ / ↓ buttons)
- **Plain-text export** so you can paste a clean version into any online application form

## Getting started (local development)

Prerequisites: [Node.js](https://nodejs.org) 18+ and npm.

```bash
git clone <your-fork-url>
cd cvMaker
npm install
npm run dev
```

Open http://localhost:5173 and start building your resume.

## Building for production

```bash
npm run build    # outputs a static site to dist/
npm run preview  # serves the production build locally for a final check
```

## Testing

```bash
npm test
```

Runs the Vitest suite covering the ATS scoring and template registry (9 templates), section-completeness logic, every exporter (plain text, LaTeX, HTML, DOCX, backups), Europass date and CEFR helpers, and the job keyword matcher.

## Deploying for free

The app is a single static site — any static host works.

### Vercel

1. Push the repo to GitHub/GitLab/Bitbucket.
2. Go to [vercel.com](https://vercel.com) → "Add New Project" → import the repo.
3. Vite is auto-detected; click Deploy. (Or from the CLI: `npx vercel`.)

### Netlify

1. Push the repo to GitHub.
2. [app.netlify.com](https://app.netlify.com) → "Add new site" → "Import an existing project".
3. Build command: `npm run build` — Publish directory: `dist`.

### GitHub Pages

1. Run `npm run build`.
2. Publish the `dist/` folder with your preferred method (e.g. the [`gh-pages`](https://www.npmjs.com/package/gh-pages) package or a GitHub Actions workflow).

## Privacy

Everything runs client-side. Your resume data is stored only in your browser's localStorage. "Clear All" deletes it permanently. Nothing is ever sent anywhere.

## Contributing

Contributions are welcome — this project exists for the community!

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -am 'Add my feature'`
4. Push the branch: `git push origin feature/my-feature`
5. Open a Pull Request

Guidelines:

- Keep the app 100% client-side — no backend, no accounts, no tracking
- Keep the resume template strictly ATS-safe: single column, standard fonts, standard headers, no images
- Run `npm run build` and make sure it passes with zero errors before opening a PR
- Bug reports and feature suggestions via [Issues](../../issues) are greatly appreciated too

## License

[MIT](LICENSE) — free to use, modify, and distribute.
