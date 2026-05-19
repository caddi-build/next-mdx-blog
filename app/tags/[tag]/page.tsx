import Link from 'next/link';
import { notFound } from 'next/navigation';

import { listPosts, listTags } from '../../../lib/posts';

type Params = { tag: string };

export async function generateStaticParams() {
  const tags = await listTags();
  return tags.map(({ tag }) => ({ tag }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { tag } = await params;
  return { title: `#${decodeURIComponent(tag)}` };
}

export default async function TagPage({ params }: { params: Promise<Params> }) {
  const { tag: rawTag } = await params;
  const tag = decodeURIComponent(rawTag);
  const posts = (await listPosts()).filter((p) => p.tags.includes(tag));
  if (posts.length === 0) notFound();

  return (
    <main className="space-y-6">
      <Link href="/tags" className="text-sm text-zinc-500 hover:text-zinc-900">
        ← All tags
      </Link>
      <h1 className="text-3xl font-semibold tracking-tight">#{tag}</h1>
      <section className="divide-y divide-zinc-200">
        {posts.map((p) => (
          <article key={p.slug} className="py-6">
            <time className="text-xs text-zinc-500">{p.date}</time>
            <h2 className="mt-1 text-lg font-medium">
              <Link href={`/blog/${p.slug}`} className="hover:underline">
                {p.title}
              </Link>
            </h2>
            {p.description ? <p className="mt-1 text-zinc-600">{p.description}</p> : null}
          </article>
        ))}
      </section>
    </main>
  );
}
