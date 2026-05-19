import { notFound } from 'next/navigation';
import Link from 'next/link';
import fs from 'node:fs/promises';
import path from 'node:path';

import { getPostMeta, listPosts } from '../../../lib/posts';

type Params = { slug: string };

export async function generateStaticParams() {
  const posts = await listPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const meta = await getPostMeta(slug);
  return {
    title: meta?.title ?? slug,
    description: meta?.description,
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const meta = await getPostMeta(slug);
  if (!meta) notFound();

  const filepath = path.join(process.cwd(), 'content', 'blog', `${slug}.mdx`);
  try {
    await fs.access(filepath);
  } catch {
    notFound();
  }
  const { default: MDX } = await import(`../../../content/blog/${slug}.mdx`);

  return (
    <article className="prose prose-zinc max-w-none">
      <Link href="/" className="text-sm text-zinc-500 no-underline hover:text-zinc-900">
        ← All posts
      </Link>
      <header className="not-prose mb-8 mt-4">
        <time className="text-xs text-zinc-500">{meta.date}</time>
        <h1 className="mt-1 text-3xl font-semibold tracking-tight">{meta.title}</h1>
        {meta.description ? <p className="mt-2 text-zinc-600">{meta.description}</p> : null}
        {meta.tags.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {meta.tags.map((t) => (
              <li key={t}>
                <Link
                  href={`/tags/${encodeURIComponent(t)}`}
                  className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-700 hover:bg-zinc-200"
                >
                  #{t}
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </header>
      <MDX />
    </article>
  );
}
