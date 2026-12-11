# Tutoring with Free AI

A beginner manual and printable toolkit for private tutors who want to write lesson notes, progress reports, parent emails, and practice worksheets with free AI — instead of by hand after every session.

Built and maintained by **Asdale Dynamics, LLC** (Indiana, formed October 2026), the company behind The Massive AI Manual and dylanasdale.github.io, where AI is explained "like a friend would": plain English, step by step, never condescending.

## What is here

- `docs/` — the beginner manual: overview, lesson notes, progress reports, parent emails, practice worksheets, and privacy rules (6 guides, 3000+ words)
- `site/` — a static HTML site with printable templates you can open in any browser and print or save as PDF
- `tests/` — automated offline tests that verify the site files and internal links

## Privacy rule

**Never enter student names, school names, or any identifying details into an AI tool.** Draft with vague placeholders, then add real details on your own device, offline. Read `docs/privacy-rules.md` before using the templates.

## Usage

Open the static site directly in your browser — no install, no server, no internet required after you have the files:

```bash
# From this folder, open the tool hub
open site/index.html          # macOS
xdg-open site/index.html      # Linux
start site/index.html         # Windows
```

Or double-click `site/index.html` in your file explorer.

From the hub you can open each printable template:

- `site/lesson-notes.html` — lesson notes after every session
- `site/progress-report.html` — monthly progress report for parents
- `site/parent-email.html` — practice reminders, scheduling, feedback, cancellations
- `site/practice-worksheet.html` — printable one-page worksheet

Each page has a print-friendly layout. Press `Ctrl+P` (or `Cmd+P` on Mac) and choose "Print to PDF" or your printer.

Read the full guides in `docs/`, starting with `docs/tutoring-with-ai.md`.

### Run the automated tests

This project has no build step and no dependencies. The tests run offline with Node.js:

```bash
npm test
```

Equivalent:

```bash
node --test
```

## What it is not

- This is educational material, not medical or legal advice.
- AI is a drafting assistant. You review and sign off on everything before sending it to a parent or student.

## License

MIT. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.

## Credit

Written and published by **Asdale Dynamics, LLC**. Plain-English AI education for beginners. dylanasdale.github.io
