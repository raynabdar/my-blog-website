# my-blog-website

An ASCII-inspired, fixed-dark portfolio with a falcon backdrop, Markdown blogs, project and experience pages, audio records, and a newsletter. Built with Next.js 16, React 19, TypeScript, and Tailwind CSS v4.

## Features

- **Terminal-inspired interface** with a fine grid, sharp geometry, and crisp rules.
- **GitHub-push content workflow** (zero CMS):
  - Blogs: add `.md` files in `content/blogs/` (guide in `blogdirection.md`).
  - Projects: edit `projects.md`.
  - Experience: edit `experience.md`.
  - Audio records: add supported audio files to `public/audio/`.
- **Email contact** at `hey@raynabdar.me`.
- **Newsletter** with subscribe / unsubscribe and optional Resend welcome emails. Setup: `docs/email-setup.md`.
- **Hardened security** with a strict CSP, HSTS, rate limits, and server-only secrets.

## Getting Started

```bash
npm install
cp .env.example .env.local
# Configure Resend variables in .env.local to enable newsletter emails.
npm run dev
```

Open http://localhost:3000 in your browser.
