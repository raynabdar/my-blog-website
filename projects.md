# Projects

Add or edit projects below using `## Project Name` blocks.
The homepage `projects` section, popup modal, and `/projects` page read directly from this file.

- Add `live:` only if the project has a live website — otherwise omit it (no button is shown).
- Add `repo:` only if the project has a GitHub repository — otherwise omit it (no button is shown).
- Allowed `pattern:` values: `nodes`, `wave`, `grid`, `matrix`, `orbit`, `bars`.

---

## pulseflow-ai
- id: pulseflow-ai
- badge: SaaS
- pattern: nodes
- tags: AI, SaaS, TypeScript, Linear
- short: ai workflow engine that turns customer support threads into prioritized linear tickets.
- long: ai workflow engine that connects Intercom, Slack, and Linear. Classifies incoming bug reports, deduplicates similar threads with embeddings, and drafts ready-to-triage issues with reproduction steps.
- repo: https://github.com/raynabdar/pulseflow-ai

## promptdiff
- id: promptdiff
- badge: OSS
- pattern: wave
- tags: CLI, LLMs, Evals, Open Source
- short: cli and web playground for regression-testing llm prompts across model releases.
- long: lightweight cli and web diff viewer for evaluating prompt changes side-by-side against golden datasets. Tracks latency, token cost, and structured JSON schema adherence in CI.
- repo: https://github.com/raynabdar/promptdiff

## Briefly
- id: briefly
- badge: AI
- pattern: grid
- tags: AI, OCR, Productivity, Next.js
- short: zero-clutter document workspace that extracts contracts, clauses, and action items.
- long: built for founders and agencies drowning in PDFs. Uploads parse locally with OCR fallback, highlighting renewal traps, payment terms, and missing deliverables in under 4 seconds.

## edge-cache-kit
- id: edge-cache-kit
- badge: Middleware
- pattern: matrix
- tags: Edge, Caching, Cloudflare, Next.js
- short: sub-20ms semantic cache middleware for Next.js and Cloudflare Workers.
- long: drops in front of OpenAI or Anthropic SDK calls to cache semantically equivalent user queries at the edge, cutting repeat inference spend by ~42% on high-traffic SaaS routes.
- repo: https://github.com/raynabdar/edge-cache-kit

## Vibeboard
- id: vibeboard
- badge: Hackathon
- pattern: orbit
- tags: Canvas, WebSockets, React, Tailwind
- short: real-time multiplayer canvas where sketches compile into Tailwind components.
- long: draw wireframes on an infinite canvas with teammates and export clean, responsive React + Tailwind code in real time over WebSockets.

## metrics-mono
- id: metrics-mono
- badge: Analytics
- pattern: bars
- tags: Stripe, PostHog, Minimal, SaaS
- short: minimalist stripe + posthog revenue dashboard built for solo founders.
- long: strips away bloated analytics suites into a single monochrome tab: MRR, churn, daily active users, and real-time webhook events in under 15kb of client JS.

---

## How to Upload a New Project

Copy this block above the `---` separator and push to GitHub:

```markdown
## my-new-project
- id: my-new-project
- badge: SaaS
- pattern: nodes
- tags: Tag1, Tag2, Tag3
- short: concise one-line description.
- long: fuller description shown inside the project popup modal.
- live: https://my-project.com
- repo: https://github.com/username/my-new-project
```

Leave out `live:` or `repo:` whenever a project does not have one — the popup automatically hides missing buttons.
