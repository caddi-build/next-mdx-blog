import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';

import { PinpointsLoader } from '../components/pinpoints-loader';

import './globals.css';

export const metadata: Metadata = {
  title: 'The Blog — built with Caddi',
  description: 'A Next.js + Tailwind + MDX blog shipped with Caddi.',
  alternates: {
    types: { 'application/rss+xml': '/feed.xml' },
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white text-zinc-900 antialiased">
        <div className="mx-auto max-w-3xl px-6 py-10">
          <header className="mb-12 flex items-center justify-between">
            <Link href="/" className="text-lg font-semibold tracking-tight">
              The Blog
            </Link>
            <nav className="flex gap-5 text-sm text-zinc-600">
              <Link href="/" className="hover:text-zinc-900">
                Posts
              </Link>
              <Link href="/tags" className="hover:text-zinc-900">
                Tags
              </Link>
              <a href="/feed.xml" className="hover:text-zinc-900">
                RSS
              </a>
            </nav>
          </header>
          {children}
        </div>
        <PinpointsLoader />
      </body>
    </html>
  );
}
