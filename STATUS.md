# STATUS

## What was built

A beginner manual and printable toolkit for private tutors who want to write lesson notes, progress reports, parent emails, and practice worksheets with free AI instead of by hand after every session. Built by Asdale Dynamics, LLC (Indiana, formed October 2026).

Files in this folder:

- `idea.md` — product idea record (VERDICT: BUILD)
- `README.md` — project overview with a Usage section containing copy-paste commands
- `LICENSE` — MIT License, copyright line "Copyright (c) 2026 Asdale Dynamics, LLC"
- `package.json` — npm project with `npm test` script (runs `node --test`)
- `docs/` — beginner manual, 6 guides (3000+ words combined):
  - `tutoring-with-ai.*` — overview and first-week plan
  - `lesson-notes-template.*` — lesson notes template, AI prompt, worked example
  - `progress-reports.*` — monthly progress report template, AI prompt, worked example
  - `parent-emails.*` — four email templates (practice reminder, scheduling, feedback, cancellation), AI prompts
  - `practice-worksheets.*` — one-page worksheet template, AI prompt, worked examples
  - `privacy-rules.*` — privacy rule: no student names or school details in AI chats
- `site/` — static HTML site (works offline, no install):
  - `index.html` — tool hub linking to every template and guide
  - `lesson-notes.html`, `progress-report.html`, `parent-email.html`, `practice-worksheet.html` — printable templates with print-friendly CSS
- `tests/site.test.js` — automated offline tests (files exist, links resolve, README usage section, LICENSE copyright line, no TODO markers, docs word count)
- `STATUS.md` — this file

## How to run it

Open the site directly in any browser — no server, no install, no account required:

```bash
open site/index.html        # macOS
xdg-open site/index.html    # Linux
start site/index.html       # Windows
```

Or double-click `site/index.html`. From the hub, open each printable template and press `Ctrl+P` / `Cmd+P` to print or save as PDF.

Read the full guides in `docs/`, starting with `docs/tutoring-with-ai.md`.

Run the automated tests:

```bash
npm test
# or equivalently: node --test
```

## Verification results

- `npm test` / `node --test`: all tests pass (verified before commit)
- All internal links across HTML files resolve to existing files
- README.md contains a Usage section with copy-paste commands
- LICENSE contains the exact line "Copyright (c) 2026 Asdale Dynamics, LLC"
- README credits Asdale Dynamics, LLC
- No stubs, TODOs, or placeholder markers in source files
- docs/ contains 3000+ words across the six guides
- Site works fully offline (no external URLs, no CDN, no external CSS/JS)

## Known gaps

- Guides are markdown plus HTML copies; the HTML copies are hand-synced with the markdown and could drift if either is edited.
- The static site is a single-folder file set; there is no search, no user accounts, and no backend — by design (local-first).
- AI features are prompt templates used in external free AI chat websites; this project does not call any AI API and contains no API keys.
- Test coverage is limited to file structure and links; it does not render HTML in a browser.
