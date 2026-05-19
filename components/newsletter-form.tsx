'use client';

// Newsletter signup that posts to a Caddi form endpoint.

import { useState, type FormEvent } from 'react';

const CADDI_FORM_SLUG = process.env.NEXT_PUBLIC_CADDI_FORM_SLUG ?? 'newsletter';
const CADDI_FORM_URL = `https://caddi.build/api/f/${CADDI_FORM_SLUG}`;

export function NewsletterForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setError(null);
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch(CADDI_FORM_URL, { method: 'POST', body: form });
      if (!res.ok) throw new Error(`status ${res.status}`);
      setStatus('sent');
      e.currentTarget.reset();
    } catch (err) {
      setStatus('error');
      setError(err instanceof Error ? err.message : 'Network error');
    }
  };

  if (status === 'sent') {
    return <p className="text-sm text-zinc-600">Thanks — first email in your inbox soon.</p>;
  }

  return (
    <form className="flex gap-2" onSubmit={onSubmit} noValidate>
      <input
        type="email"
        name="email"
        placeholder="you@domain.com"
        required
        autoComplete="email"
        className="flex-1 rounded-md border border-zinc-300 px-3 py-2 text-sm"
      />
      <input
        type="text"
        name="__caddi_honeypot"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: 'none' }}
      />
      <button
        type="submit"
        disabled={status === 'sending'}
        className="rounded-md bg-zinc-900 px-3 py-2 text-sm font-medium text-white"
      >
        {status === 'sending' ? 'Subscribing…' : 'Subscribe'}
      </button>
      {error ? (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </form>
  );
}
