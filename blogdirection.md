# Blog Direction — Publishing Blogs & Audio via GitHub

This site uses a **zero-CMS, GitHub-push workflow**. Pushing a Markdown file to `content/blogs/` publishes the post live automatically. Pushing an audio file to `public/audio/` adds it live to `records`.

---

## 1. Where to Put Blog Files

Create a `.md` file inside:

```text
content/blogs/your-post-slug.md
```

The filename (without `.md`) becomes the URL slug:

```text
content/blogs/nanotech-transistors.md  ->  /blogs/nanotech-transistors
```

Use lowercase letters, numbers, and hyphens only (`a-z`, `0-9`, `-`).

---

## 2. Frontmatter Format (Copy & Paste)

Every blog `.md` file starts with frontmatter between `---` lines:

```markdown
---
title: Inside Sub-2nm Nanotech
excerpt: Why traditional FinFET scaling hit leakage walls and how GAA nanosheets work.
date: 2026-12-28
category: Nanotech
tags: Nanotech, Hardware, Science
image: /images/blogs/nanosheet.jpg
status: published
---

Write your post content here...
```

### Fields
- `title` *(required)* — Post title shown on `/blogs` and at the top of the article.
- `excerpt` *(required)* — Short 1–2 sentence summary.
- `date` *(required)* — `YYYY-MM-DD` (or full ISO date). Posts sort newest first.
- `category` *(optional)* — Primary topic (e.g., `Science`, `Tech`, `Nanotech`, `Hardware`).
- `tags` *(optional)* — Comma-separated tags (e.g., `Nanotech, Physics, Silicon`).
- `image` *(optional)* — Path to an image in `public/images/blogs/` (e.g., `/images/blogs/photo.jpg`) or an `https://` image URL.
  - The blog layout stays **identical** whether `image` is provided or omitted.
- `status` *(optional)* — `published` (default) or `draft` (hidden from public site).

---

## 3. How to Create & Manage Tags

There is **no separate tag config file needed**. Tags are created automatically when you add them to any blog's frontmatter:

```markdown
tags: Science, Nanotech, Quantum, Photonics
```

- Every unique tag you write across `content/blogs/*.md` automatically appears in the **`view more`** tag selector popup on `/blogs`.
- The top filter row shows `all`, `science`, `tech`, `nanotech`, `hardware`, and `view more`.
- Clicking **`view more`** (or clicking the white square search button with an empty search input) opens the popup with **every tag you've created**, plus post counts.
- Tags are normalized to lowercase automatically, so `Tech` and `tech` merge into one tag.
- Removing a tag from all blog files removes it from the popup automatically.
- Do **not** use the tag `journal` — blogs are strictly standalone essays and technical posts.

---

## 4. Formatting: Code, Diagrams & Inline Images

### Code Blocks
````markdown
```ts
export function greet(name: string) {
  return `hello ${name}`;
}
```
````

### Architecture / Flow Diagrams
Use ```` ```diagram ```` for crisp monospace diagrams:

````markdown
```diagram
[Client] ──► [API Route] ──► [Markdown Store]
```
````

### Headings, Quotes & Lists
```markdown
## Section Heading
### Subheading

> Important takeaway or quote.

- Bullet item one
- Bullet item two
```

### Inline Images (Same Clean Layout)
Place images inside `public/images/blogs/` and reference them like this:

```markdown
![Caption text](/images/blogs/circuit.jpg)
```

Whether an image is included in the frontmatter, inline, or omitted completely, the blog typography, spacing, and card layout remain completely consistent.

---

## 5. How to Publish Audio Files to `records`

Drop audio files directly into:

```text
public/audio/
```

Supported formats: `.mp3`, `.wav`, `.ogg`, `.m4a`, `.flac`, `.aac`.

- Filenames become track titles automatically (e.g., `warm-static--lofi-pad.mp3` displays title **Warm Static** and subtitle **lofi pad**, using `--` to separate title and artist).
- Push to GitHub and the new track appears live on both the homepage `records` section and `/records`.
- Delete a file from `public/audio/` to remove it from the player.

---

## 6. Deploying Updates

```bash
git add content/blogs/ public/images/blogs/ public/audio/
git commit -m "content: add new blog post and audio track"
git push origin main
```

Once deployed (e.g., Vercel or Node server), every push updates your live blogs, tags, images, and audio tracks automatically.
