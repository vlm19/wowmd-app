# Quick tool ratings

One shared widget (`rating-widget.js` + `rating-widget.css`) runs on all generated
website pages, the 404 page and the React application shell. It appears after
eight seconds, follows the page/app language (en, zh, ja, ko, de, fr) and uses a
small bottom-right dock. While visible, page content scrolls in the viewport above
the dock, so the prompt does not cover text or controls. Both choices have equal
weight: green for Good, amber for Not so good. App light/dark themes are supported.

Clicking a choice hides the prompt immediately. `wowmd.toolRating.v1` in
localStorage is shared across website and app routes. An acknowledged vote stays
hidden permanently in that browser profile, until its site data is cleared.
Closing without voting hides it for the tab session and records no rating.
Unavailable browser storage means suppression survives only the current page.

The client persists an unacknowledged payload and retries it three times, on the
next page load, or when the network comes back. Retries use the same UUID. D1's
primary key prevents double counting if the first response was lost. Browser
storage is not a guarantee that a human can vote only once across devices or
after clearing site data. There is no account or persistent device identifier.

## API and data

`POST /api/ratings` accepts:

```json
{"id":"<UUID v4>","rating":"good","locale":"en","surface":"app","page":"/app/reader"}
```

The function uses the existing `DB` binding (`wowmd-feedback`) and writes to the
separate `tool_ratings` table. It validates choices, language, surface, UUID,
public path syntax, origin and a 1 KiB body limit. An atomic conditional insert
allows up to five new ratings per IP hash per ten minutes. The IP hash rotates
daily; raw IPs and user agents are not stored. This is basic spam mitigation, not
strong identity verification. Failed writes return a retryable 503.

Only allowlisted public page categories leave the client. Reader IDs, document
names/content, annotations, query parameters and fragments are excluded. The
privacy policy includes a translated explanation of these optional ratings.

## Rollout

First apply the additive migration to the existing production database, then
deploy the Pages site including the rebuilt app. From `website/`:

```powershell
wrangler d1 execute wowmd-feedback --remote --file migrations/0001_tool_ratings.sql
```

The migration creates a table and indexes only. Existing feedback and waiting-list
entries are untouched. `schema.sql` also includes the table for a fresh local DB.
Do not upload a prompt without the API and migration: pending votes would remain
unacknowledged. For a local test, replace `--remote` with `--local` and use the same
`--persist-to` directory as `wrangler pages dev`.

Example production aggregation (read-only):

```sql
SELECT rating, COUNT(*) AS votes
FROM tool_ratings
GROUP BY rating;

SELECT substr(created_at, 1, 10) AS day, surface, locale, rating, COUNT(*) AS votes
FROM tool_ratings
GROUP BY day, surface, locale, rating
ORDER BY day DESC;
```

## Verification

`npm test` in `website/` uses Node 22.13+ and real in-memory SQLite to verify the
deployed handler's validation, SQL, constraints, deduplication and rate limits.
`npm run verify` checks regenerated localized pages and SEO.

Run `node scripts/verify-ratings.mjs` from the repository root against a local
Pages/D1 preview on port 4174 (or `SITE_URL`). It writes test votes and checks real
API acceptance, six mobile languages, distinct button colors, unobstructed content,
reader layout, immediate dismissal, cross-route persistence, and failed-request
replay. It refuses non-local hosts and saves screenshots/report under
`output/playwright/ratings/`. Chrome and `scripts/` dependencies are required.
