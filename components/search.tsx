'use client';

// Client-side fuzzy-ish search across post titles + descriptions + tags.
// For a blog under ~500 posts this is plenty fast without indexing.

import { useMemo, useState } from 'react';
import Link from 'next/link';

import type { PostMeta } from '../lib/posts';

export function Search({ posts }: { posts: PostMeta[] }) {
  const [q, setQ] = useState('');

  const matches = useMemo(() => {
    const query = q.trim().toLowerCase();
    if (!query) return [];
    return posts
      .filter((p) => {
        const hay = `${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase();
        return query.split(/\s+/).every((tok) => hay.includes(tok));
      })
      .slice(0, 8);
  }, [q, posts]);

  return (
    <div className="relative">
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search posts…"
        className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm"
      />
      {matches.length > 0 ? (
        <ul className="mt-2 divide-y divide-zinc-100 rounded-md border border-zinc-200 bg-white shadow-sm">
          {matches.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/blog/${p.slug}`}
                className="block px-3 py-2 text-sm hover:bg-zinc-50"
                onClick={() => setQ('')}
              >
                <span className="font-medium">{p.title}</span>
                {p.description ? <span className="ml-2 text-zinc-500">{p.description}</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
