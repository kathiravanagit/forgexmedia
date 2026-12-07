<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Brand palette rules

Beige `#E8DCC8` / crimson `#C8102E` / black `#111111` (black always as the
`gradient-ink` gradient, never a flat fill).

Crimson on beige only works at display size or as a solid fill. Small red
text, eyebrows, numbering, error text, red-at-opacity borders and thin red
rules on beige anti-alias into pink — use `text-ink` / `border-ink` there.
Keep crimson for: solid fills (`bg-crimson` buttons, marquee bands, the
form's top rule), display-size accents (headline words and periods), the
logo mark, and anything on a black surface.
