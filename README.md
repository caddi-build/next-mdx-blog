# next-mdx-blog

A Caddi starter — a Next.js 15 + Tailwind v4 + MDX blog. Tag pages,
client-side search, RSS feed at `/feed.xml`, newsletter signup, and the
Pinpoints feedback widget pre-wired.

## Get started

This template is meant to be scaffolded by Caddi:

```bash
caddi init --template=next-mdx-blog
```

That command:

- Clones this repo into a new GitHub repo on your connected org
- Creates `main`, `staging`, `dev` branches
- Wires up a Vercel project with the right env vars
- Triggers a first deploy
- Drops the Pinpoints widget on the staging URL so you can test it

## Local dev

```bash
pnpm install
pnpm dev
# → http://localhost:3000
```

## What's in the box

- **Posts** at `/blog/<slug>` from `content/blog/*.mdx`
- **Tags** — landing at `/tags`, per-tag at `/tags/<tag>`
- **Search** — client-side, lives in the header of the homepage
- **RSS** at `/feed.xml`
- **`@caddi/forms-sdk`** wired to a `newsletter` form endpoint — the
  real Caddi form id is filled in by `caddi init`
- **`@caddi/pinpoints-sdk`** loaded conditionally per environment, per
  the flags in `caddi.json > pinpoints`
- **Tailwind v4** + `@tailwindcss/typography` for `prose` post layouts
- **AGENTS.md** at the repo root — your AI agent reads this and uses
  the `caddi` CLI to deploy / manage env vars / act on feedback

## Configure

| File                 | Purpose                                                     |
| -------------------- | ----------------------------------------------------------- |
| `caddi.json`         | Workspace, project, framework, env mapping, Pinpoints flags |
| `AGENTS.md`          | The contract your AI follows when shipping this site        |
| `.env.example`       | Env vars: site URL + Caddi ids                              |
| `content/blog/*.mdx` | Posts                                                       |

## Deploy

```bash
caddi deploy
caddi env set NEXT_PUBLIC_SITE_URL https://blog.acme.com
caddi promote staging prod
caddi domains add blog.acme.com
```

See `caddi --help` for the full list.
