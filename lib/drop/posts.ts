import fs from "node:fs";
import path from "node:path";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";

/**
 * Drop-folder posts: JSON files committed by the external publisher into
 * content/posts/<type>/<slug>.json. The folder may not exist, in which case
 * every helper returns an empty result.
 */
export type DropPost = {
  type: string;
  slug: string;
  title: string;
  description?: string;
  author?: string;
  authorSlug?: string;
  date?: string;
  dateModified?: string;
  readingTime?: string;
  excerpt?: string;
  content: string;
  jsonLd?: string;
  seoTitle?: string;
  reviewJsonLd?: string;
  ogImage?: string;
  ctaUrl?: string;
  /** Optional. A post is served only under its own locale; absent means "en". */
  locale?: string;
};

const POSTS_DIR = path.join(process.cwd(), "content", "posts");
const SAFE = /^[A-Za-z0-9][A-Za-z0-9._-]*$/;

export function postLocale(post: DropPost): Locale {
  return post.locale && isLocale(post.locale) ? post.locale : defaultLocale;
}

function listFiles(): { type: string; slug: string }[] {
  if (!fs.existsSync(POSTS_DIR)) return [];
  const out: { type: string; slug: string }[] = [];
  for (const type of fs.readdirSync(POSTS_DIR, { withFileTypes: true })) {
    if (!type.isDirectory() || !SAFE.test(type.name)) continue;
    for (const f of fs.readdirSync(path.join(POSTS_DIR, type.name))) {
      if (f.endsWith(".json")) out.push({ type: type.name, slug: f.slice(0, -5) });
    }
  }
  return out;
}

function read(type: string, slug: string): DropPost | null {
  if (!SAFE.test(type) || !SAFE.test(slug)) return null;
  const file = path.join(POSTS_DIR, type, `${slug}.json`);
  if (!fs.existsSync(file)) return null;
  try {
    const post = JSON.parse(fs.readFileSync(file, "utf8")) as DropPost;
    return post && typeof post.title === "string" && typeof post.content === "string"
      ? { ...post, type, slug }
      : null;
  } catch {
    return null;
  }
}

/** Slugs are looked up across all type folders (first match wins, sorted). */
export function getDropPost(slug: string, locale: Locale): DropPost | null {
  const types = listFiles()
    .filter((f) => f.slug === slug)
    .map((f) => f.type)
    .sort();
  for (const type of types) {
    const post = read(type, slug);
    if (post && postLocale(post) === locale) return post;
  }
  return null;
}

export function getAllDropPosts(): DropPost[] {
  return listFiles()
    .map((f) => read(f.type, f.slug))
    .filter((p): p is DropPost => p !== null);
}

