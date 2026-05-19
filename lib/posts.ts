// Reads blog posts from `content/blog/*.mdx`. Each post has frontmatter
// with `title`, `description`, `date`, and a `tags` string array.

import fs from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  tags: string[];
};

const POSTS_DIR = path.join(process.cwd(), 'content', 'blog');

export async function listPosts(): Promise<PostMeta[]> {
  const files = await fs.readdir(POSTS_DIR);
  const posts = await Promise.all(
    files
      .filter((f) => f.endsWith('.mdx'))
      .map(async (file) => {
        const raw = await fs.readFile(path.join(POSTS_DIR, file), 'utf-8');
        const { data } = matter(raw);
        const tagsRaw = data.tags;
        const tags: string[] = Array.isArray(tagsRaw) ? tagsRaw.map(String) : [];
        return {
          slug: file.replace(/\.mdx$/, ''),
          title: String(data.title ?? file),
          description: String(data.description ?? ''),
          date: String(data.date ?? ''),
          tags,
        };
      }),
  );
  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export async function getPostMeta(slug: string): Promise<PostMeta | null> {
  try {
    const raw = await fs.readFile(path.join(POSTS_DIR, `${slug}.mdx`), 'utf-8');
    const { data } = matter(raw);
    const tagsRaw = data.tags;
    const tags: string[] = Array.isArray(tagsRaw) ? tagsRaw.map(String) : [];
    return {
      slug,
      title: String(data.title ?? slug),
      description: String(data.description ?? ''),
      date: String(data.date ?? ''),
      tags,
    };
  } catch {
    return null;
  }
}

export async function listTags(): Promise<{ tag: string; count: number }[]> {
  const posts = await listPosts();
  const counts = new Map<string, number>();
  for (const p of posts) {
    for (const t of p.tags) {
      counts.set(t, (counts.get(t) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([tag, count]) => ({ tag, count }))
    .sort((a, b) => b.count - a.count);
}
