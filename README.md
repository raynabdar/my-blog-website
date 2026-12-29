# my-blog-website

Minimalist dark developer portfolio, Markdown blogging platform, interactive 3D bookshelf, WebGL falcon dither veil, audio records player, newsletter, and Cal.com booking page built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Features

- **Dark liquid-glass theme** with subtle WebGL `DitherVeil` falcon background (`public/images/falcon.jpeg`) and matching full-screen `404` page.
- **Persistent hero portrait** (`public/images/me.jpeg`) that unlocks from monochrome to normal color on hover via cookie.
- **GitHub-push content workflow** (zero CMS):
  - Blogs: add `.md` files in `content/blogs/` (guide in `blogdirection.md`).
  - Projects: edit `projects.md` (with conditional `Check Live` and `Check GitHub Repo` popup buttons).
  - Experience: edit `experience.md` (openable company folder that auto-closes on scroll).
  - Audio Records: drop `.mp3` / `.wav` / `.ogg` / `.m4a` / `.flac` files in `public/audio/`.
- **Interactive 3D Bookshelf** with subtle Web Audio sound effects.
- **Halftone Wordmark Footer** rendering interactive white `RAYN` dots.
- **Cal.com integration** (`https://cal.com/raynabdar/quick-meet`) + direct project brief fallback.
- **Functional newsletter** with subscribe / unsubscribe stored in Resend Contacts, plus welcome emails. Setup: `docs/email-setup.md`.
- **Hardened security**: strict CSP, HSTS, `X-Frame-Options`, `nosniff`, rate limiting, honeypots, and server-only secrets.

## Getting Started

```bash
npm install
cp .env.example .env.local
# add CAL_API_KEY and Resend vars from docs/email-setup.md in .env.local
npm run dev
```

Open http://localhost:3000 in your browser.
