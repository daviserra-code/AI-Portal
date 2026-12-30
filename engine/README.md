# Content engine

Finds the few AI stories worth explaining to ordinary readers and, from step 2, drafts them for the editor.
The full plan is the "AI-Portal content engine" doc. In short:

- It reads the feeds in `feeds.json` once a day.
- It groups items that cover the same story and keeps stories carried by **2 independent outlets, or 1 independent outlet plus the primary source** (the company's or regulator's own announcement). A company's announcement never counts as independent coverage of itself. (Loosened on 2026-12-30 from "2 independent outlets", which left most days with no candidate.)
- It picks at most 2 stories a day. On a day with none, it drafts the next topic of `backlog.md` instead (the evergreen fallback), so the site keeps growing when the news is thin.
- It skips stories and backlog topics already drafted in an open pull request, so a waiting draft is never written twice.
- Every draft is `status: draft`. Only the editor approves (see README, "How publishing works").

## Files

| Path | What |
| --- | --- |
| `engine/feeds.json` | Sources, their section and trust tier. Edit this to add or drop a feed. |
| `engine/seen.json` | Links already drafted or rejected, so a story never comes back. |
| `scripts/engine/lib.mjs` | Feed parsing, AI filter, story grouping, ranking. |
| `engine/prompts/triage.md` | How stories are judged. Edit it to change what counts as worth a piece. |
| `engine/prompts/draft.md` | How drafts are written: voice, rules, banned phrases. Edit it to tune the writing. |
| `scripts/engine/collect.mjs` | Reads all feeds and returns ranked stories. |
| `scripts/engine/pending.mjs` | Reads open pull requests: drafts, drafted links and ticked backlog topics waiting for the editor. |
| `engine/backlog.md` | Evergreen topics, top first. The fallback drafts the next unticked one and ticks it; when fewer than 4 remain it adds 10 new ones for the editor to keep or delete. |
| `scripts/engine/dry-run.mjs` | Writes `engine-report.md`: today's picks, roundup candidates, feed health. No model. |
| `scripts/engine/draft.mjs` | Triage (Claude Haiku 5.5) and drafting (Claude Opus 5.5), the content gate, and `engine-drafts.md`. |
| `.github/workflows/engine.yml` | Runs daily at 06:00 Italian time and opens a "Drafts for <day>" pull request. On a day with no drafts it sends a silent one-line Telegram message instead (`scripts/editor/quiet.mjs`), so a quiet day never looks like a broken engine. Needs the `ANTHROPIC_API_KEY` secret. |

Run it locally with `npm run engine:dry-run`, or `ANTHROPIC_API_KEY=... npm run engine:draft` to draft.

## How a draft is made

1. Stories with enough sources (above) from the last 72 hours go to triage, which scores each from 0 to 5 on reader impact, whether it will last, whether we can add something, and relevance to super intelligence and policy. A story needs 9 out of 20 (12 at launch, 10 from 2026-10-11, 9 from 2026-12-30). A story that repeats a page already on the site, or a draft waiting in a pull request, is listed as "update" instead of drafted. A new development on a topic we already cover is drafted as a new piece that links to the older page.
1. If no story was drafted, the engine takes the next unticked topic in `backlog.md`, asks Claude (with web search) for the 4 to 6 most reliable pages on it, fetches them, and drafts an explainer from those pages only. It ticks the topic in the same pull request. If even this fails, the "no drafts today" Telegram message arrives with a sound and says why.
2. For each pick (max 2 a day in total), the engine fetches the source pages and asks Claude for a draft that uses only those sources. Anything worth checking goes in a short list in the pull request and the Telegram message, not in the text, so a good draft publishes with one `/publish`. Source URLs the model did not receive are removed.
3. The draft must pass `scripts/check-content.mjs`. A failing draft gets one retry with the errors, then is dropped.
4. Drafts land in a pull request as `status: draft` with a checklist for each one. The editor gets a Telegram message with a link. To publish, the editor comments `/publish` on the pull request (see README, "How publishing works"). To reject a story, delete its file; its links are in `seen.json`, so it never comes back.

## Repository setting

The workflow opens pull requests with GitHub's built-in token. This needs Settings > Actions > General > Workflow permissions > "Allow GitHub Actions to create and approve pull requests". Without it, drafts are pushed to a `drafts/...` branch and the run shows a warning.

## Steps

1. Feeds and dry run. Done.
2. Reader-impact triage and drafting with Claude, the content gate, and a daily "Drafts" pull request. Done.
3. Sunday roundup ("The week in AI, explained") and Observatory entries.
