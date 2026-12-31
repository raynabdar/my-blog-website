# my-blog-website

Minimalist ASCII-inspired developer portfolio, falcon backdrop, Markdown blogging platform, audio records player, and newsletter built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Features

- **Terminal-inspired interface** with a fine grid, sharp geometry, crisp rules, and smooth motion.
- **Persistent hero portrait** (`public/images/me.jpeg`) that unlocks from monochrome to normal color on hover via cookie.
- **GitHub-push content workflow** (zero CMS):
  - Blogs: add `.md` files in `content/blogs/` (guide in `blogdirection.md`).
  - Projects: edit `projects.md` (with conditional `Check Live` and `Check GitHub Repo` popup buttons).
  - Experience: edit `experience.md` (openable company folder that auto-closes on scroll).
  - Audio Records: drop `.mp3` / `.wav` / `.ogg` / `.m4a` / `.flac` files in `public/audio/`.
- **Halftone Wordmark Footer** rendering interactive white `RAYN` dots.
- **Email contact** at `hey@raynabdar.me`.
- **Functional newsletter** with subscribe / unsubscribe and optional Resend welcome emails.
- **Hardened security**: strict CSP, HSTS, `X-Frame-Options`, `nosniff`, rate limiting, honeypots, and server-only secrets.

## Getting Started

```bash
npm install
cp .env.example .env.local
# add your optional RESEND_API_KEY in .env.local
npm run dev
```

Open http://localhost:3000 in your browser.
