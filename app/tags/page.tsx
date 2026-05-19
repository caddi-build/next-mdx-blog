import Link from 'next/link';

import { listTags } from '../../lib/posts';

export const metadata = { title: 'Tags' };

export default async function TagsPage() {
  const tags = await listTags();

  return (
    <main className="space-y-6">
      <h1 className="text-3xl font-semibold tracking-tight">Tags</h1>
      <ul className="flex flex-wrap gap-2">
        {tags.map(({ tag, count }) => (
          <li key={tag}>
            <Link
              href={`/tags/${encodeURIComponent(tag)}`}
              className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700 hover:bg-zinc-200"
            >
              #{tag} <span className="text-zinc-500">{count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
