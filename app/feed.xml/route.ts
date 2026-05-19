import { NextResponse } from 'next/server';

import { listPosts } from '../../lib/posts';

// RSS 2.0 feed. Sites that want Atom can swap to a fuller library; this
// hand-rolled version covers what readers actually look for.

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

function escapeXml(s: string) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const posts = await listPosts();

  const items = posts
    .map((p) => {
      const url = `${SITE_URL}/blog/${p.slug}`;
      const pubDate = p.date ? new Date(p.date).toUTCString() : new Date().toUTCString();
      return `<item>
  <title>${escapeXml(p.title)}</title>
  <link>${escapeXml(url)}</link>
  <guid isPermaLink="true">${escapeXml(url)}</guid>
  <pubDate>${pubDate}</pubDate>
  <description>${escapeXml(p.description)}</description>
</item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
<channel>
  <title>The Blog</title>
  <link>${escapeXml(SITE_URL)}</link>
  <description>A Next.js + MDX blog shipped with Caddi.</description>
  <language>en</language>
${items}
</channel>
</rss>`;

  return new NextResponse(xml, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  });
}
