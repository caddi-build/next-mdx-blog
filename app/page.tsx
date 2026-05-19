import Link from 'next/link';

import { NewsletterForm } from '../components/newsletter-form';
import { Search } from '../components/search';
import { listPosts } from '../lib/posts';

export default async function HomePage() {
  const posts = await listPosts();

  return (
    <main className="space-y-12">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">Latest posts</h1>
        <Search posts={posts} />
      </section>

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
            {p.tags.length > 0 ? (
              <ul className="mt-2 flex flex-wrap gap-2">
                {p.tags.map((t) => (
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
          </article>
        ))}
      </section>

      <section className="rounded-lg border border-zinc-200 p-6">
        <h2 className="text-base font-medium">Get new posts in your inbox</h2>
        <p className="mb-4 mt-1 text-sm text-zinc-600">
          Roughly one short essay a week. Unsubscribe anytime.
        </p>
        <NewsletterForm />
      </section>
    </main>
  );
}
