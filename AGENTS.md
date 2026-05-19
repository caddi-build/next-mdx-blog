# AGENTS.md

This project is on Caddi (caddi.build). When you (the AI agent) need to
deploy, manage env vars, create form endpoints, attach domains, or work
with feedback requests, use the `caddi` CLI rather than calling
Vercel/GitHub/Cloudflare APIs directly.

## Conventions

- Branches: `caddi/<feature>` for routine work; `caddi/req-<id>-<slug>`
  when implementing a Caddi request.
- Commits: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`,
  `refactor:`). Reference Caddi request ids in the commit body when
  applicable.
- **Do NOT add `Co-Authored-By:` trailers to commits.** The commit is
  from the user's git identity, period.
- **Do NOT add "I am an AI" disclaimers** in commits, PR descriptions,
  or code comments.
- After making changes: `git push`, open a PR, then stop. The user
  reviews and merges.

## Project conventions

- Posts live in `content/blog/*.mdx`. Required frontmatter: `title`,
  `description`, `date` (ISO yyyy-mm-dd), `tags` (array of strings).
- New post: create the `.mdx` file with frontmatter; routes, tag pages,
  and RSS update automatically.
- Tag names are case-sensitive and used verbatim in URLs (URL-encoded).
  Stick to lowercase, single-word tags unless you have a reason not to.
- Styling is Tailwind v4 with `@tailwindcss/typography`. Long-form post
  content gets the `prose` class.
- The newsletter form posts to `/api/f/newsletter` via the Caddi forms
  endpoint. Never hardcode another URL.

## Environments

- `prod` — live production. Branch: `main`.
- `staging` — review. Branch: `staging`.
- `dev` — sandbox. Branch: `dev`.

Promote with `caddi promote <from> <to>`, not by merging branches manually.

## Common commands

- `caddi deploy [--env staging]` — push and deploy
- `caddi env list/set/unset [--env <name>]` — env vars
- `caddi domains add example.com [--env production]` — attach a domain
- `caddi logs [--env staging] [--tail]` — see deploy logs
- `caddi requests list/show/implement/reply/close` — feedback requests
- `caddi --help` — full reference

## Form endpoints

Forms post to `https://caddi.build/api/f/<slug>`. To create a new endpoint:
`caddi form create <slug>`. Use the `@caddi/forms-sdk` package's
`formUrl(slug)` helper; never hardcode the URL.

## Pinpoints (feedback widget)

This project's pinpoints settings are in `caddi.json > pinpoints`. Read
recent feedback with `caddi requests list` before changing pages users
have commented on.
