import { readdir, readFile } from "fs/promises";
import path from "path";
import { estimateReadingTime, isValidSlug, safeUrl, slugify } from "@/lib/security";
import { readJsonFile, writeJsonFile } from "@/lib/storage";
import type { BlogPost, Experience, PatternType, Project, Track } from "@/types/portfolio";

const ROOT = process.cwd();
const BLOGS_DIR = path.resolve(ROOT, "content", "blogs");
const AUDIO_DIR = path.resolve(ROOT, "public", "audio");
const EXPERIENCE_MD = path.resolve(ROOT, "experience.md");
const PROJECTS_MD = path.resolve(ROOT, "projects.md");
const RECS_FILE = "recommendations.json";

const AUDIO_EXTS = new Set([".mp3", ".wav", ".ogg", ".m4a", ".flac", ".aac"]);
const PATTERNS = new Set<PatternType>(["nodes", "wave", "grid", "matrix", "orbit", "bars"]);

function parseFrontmatter(raw: string): { meta: Record<string, string>; body: string } {
  const normalized = raw.replace(/\r\n/g, "\n");
  if (!normalized.startsWith("---\n")) {
    return { meta: {}, body: normalized.trim() };
  }
  const end = normalized.indexOf("\n---\n", 4);
  if (end === -1) {
    return { meta: {}, body: normalized.trim() };
  }
  const header = normalized.slice(4, end);
  const body = normalized.slice(end + 5).trim();
  const meta: Record<string, string> = {};
  for (const line of header.split("\n")) {
    const colon = line.indexOf(":");
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim().toLowerCase();
    const val = line.slice(colon + 1).trim().replace(/^["']|["']$/g, "");
    if (key) meta[key] = val;
  }
  return { meta, body };
}

function safeImagePath(raw?: string): string | undefined {
  if (!raw) return undefined;
  if (raw.startsWith("/images/blogs/") && !raw.includes("..")) return raw;
  return safeUrl(raw) ?? undefined;
}

function safeLogoPath(raw?: string): string {
  if (raw && raw.startsWith("/images/") && !raw.includes("..")) return raw;
  const external = raw ? safeUrl(raw) : null;
  return external || "/images/companies/independent.svg";
}

function stripFencedCode(markdown: string): string {
  return markdown.replace(/```[\s\S]*?```/g, "");
}

function parseListBlocks(markdown: string): Array<{ heading: string; fields: Record<string, string> }> {
  const normalized = stripFencedCode(markdown.replace(/\r\n/g, "\n"));
  const mainPart = normalized.split(/\n---\s*\n+##\s+How to\b/i)[0] ?? normalized;
  const sections = mainPart.split(/^##\s+/m).slice(1);
  const items: Array<{ heading: string; fields: Record<string, string> }> = [];

  for (const section of sections) {
    const lines = section.split("\n");
    const heading = (lines[0] || "").trim();
    if (!heading || /^how to\b/i.test(heading)) continue;

    const fields: Record<string, string> = {};
    for (const line of lines.slice(1)) {
      const match = line.match(/^\s*-\s*([a-zA-Z0-9_-]+)\s*:\s*(.+)$/);
      if (!match) continue;
      fields[match[1].toLowerCase()] = match[2].trim();
    }
    if (Object.keys(fields).length > 0) {
      items.push({ heading, fields });
    }
  }
  return items;
}

export async function getRecommendationsMap(): Promise<Record<string, number>> {
  const data = await readJsonFile<Record<string, number>>(RECS_FILE, {});
  return data && typeof data === "object" ? data : {};
}

export async function getAllBlogs(): Promise<BlogPost[]> {
  let entries: string[] = [];
  try {
    entries = await readdir(BLOGS_DIR);
  } catch {
    return [];
  }

  const recs = await getRecommendationsMap();
  const posts: BlogPost[] = [];

  for (const entry of entries) {
    if (!entry.endsWith(".md")) continue;
    const rawSlug = entry.slice(0, -3);
    const slug = slugify(rawSlug);
    if (!isValidSlug(slug)) continue;

    const filePath = path.resolve(BLOGS_DIR, entry);
    if (!filePath.startsWith(`${BLOGS_DIR}${path.sep}`)) continue;

    try {
      const raw = await readFile(filePath, "utf8");
      const { meta, body } = parseFrontmatter(raw);
      if (meta.status?.toLowerCase() === "draft") continue;

      const title = meta.title || rawSlug.replace(/-/g, " ");
      const excerpt =
        meta.excerpt ||
        body
          .replace(/```[\s\S]*?```/g, "")
          .replace(/[#>*_`!\[\]\(\)]/g, "")
          .trim()
          .slice(0, 180);

      const category = (meta.category || "Tech").trim();
      const rawTags = (meta.tags || category)
        .split(",")
        .map((t) => t.trim())
        .filter((t) => t && t.toLowerCase() !== "journal");
      const uniqueTags = Array.from(new Set(rawTags));

      const dateRaw = meta.date || new Date().toISOString().slice(0, 10);
      const parsedDate = new Date(dateRaw);
      const isoDate = Number.isNaN(parsedDate.getTime())
        ? new Date().toISOString()
        : parsedDate.toISOString();

      posts.push({
        slug,
        title,
        excerpt,
        content: body,
        category: category.toLowerCase() === "journal" ? "Tech" : category,
        tags: uniqueTags,
        coverImage: safeImagePath(meta.image),
        readingTime: estimateReadingTime(body),
        status: "published",
        recommendations: Math.max(0, Number(recs[slug] || 0)),
        publishedAt: isoDate,
        updatedAt: isoDate,
      });
    } catch {
      continue;
    }
  }

  return posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  if (!isValidSlug(slug)) return null;
  const posts = await getAllBlogs();
  return posts.find((post) => post.slug === slug) || null;
}

export async function getRecommendedBlogs(currentSlug: string, limit = 3): Promise<BlogPost[]> {
  const posts = await getAllBlogs();
  return posts
    .filter((post) => post.slug !== currentSlug)
    .sort((a, b) => b.recommendations - a.recommendations)
    .slice(0, limit);
}

export async function adjustRecommendation(slug: string, delta: 1 | -1): Promise<number | null> {
  if (!isValidSlug(slug)) return null;
  const post = await getBlogBySlug(slug);
  if (!post) return null;

  const recs = await getRecommendationsMap();
  const nextCount = Math.max(0, Number(recs[slug] || 0) + delta);
  recs[slug] = nextCount;
  await writeJsonFile(RECS_FILE, recs);
  return nextCount;
}

function formatAudioLabel(str: string): string {
  return str
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

export async function getAudioTracks(): Promise<Track[]> {
  let files: string[] = [];
  try {
    files = await readdir(AUDIO_DIR);
  } catch {
    return [];
  }

  return files
    .filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return AUDIO_EXTS.has(ext) && !file.startsWith(".");
    })
    .sort((a, b) => a.localeCompare(b))
    .map((filename) => {
      const base = filename.slice(0, -path.extname(filename).length);
      const [rawTitle, rawArtist] = base.split("--");
      return {
        id: slugify(base) || filename,
        title: formatAudioLabel(rawTitle || base),
        artist: rawArtist ? formatAudioLabel(rawArtist) : "audio record",
        src: `/audio/${encodeURIComponent(filename)}`,
        filename,
      };
    });
}

export async function getExperiences(): Promise<Experience[]> {
  try {
    const raw = await readFile(EXPERIENCE_MD, "utf8");
    const blocks = parseListBlocks(raw);
    return blocks.map(({ heading, fields }) => ({
      company: heading,
      role: fields.role || "Engineer",
      started: fields.started || fields.period || "",
      duration: fields.duration || "",
      period: fields.period || fields.started || "",
      location: fields.location || "Remote",
      logo: safeLogoPath(fields.logo),
      summary: fields.summary || "",
      stack: (fields.stack || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    }));
  } catch {
    return [];
  }
}

export async function getProjects(): Promise<Project[]> {
  try {
    const raw = await readFile(PROJECTS_MD, "utf8");
    const blocks = parseListBlocks(raw);
    return blocks.map(({ heading, fields }) => {
      const rawPattern = (fields.pattern || "nodes") as PatternType;
      const pattern: PatternType = PATTERNS.has(rawPattern) ? rawPattern : "nodes";
      const liveUrl = fields.live ? safeUrl(fields.live) ?? undefined : undefined;
      const repoUrl = fields.repo ? safeUrl(fields.repo) ?? undefined : undefined;
      return {
        id: slugify(fields.id || heading) || heading,
        title: heading,
        badge: fields.badge || undefined,
        tags: (fields.tags || "")
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        shortDesc: fields.short || "",
        longDesc: fields.long || fields.short || "",
        pattern,
        liveUrl,
        repoUrl,
      };
    });
  } catch {
    return [];
  }
}
