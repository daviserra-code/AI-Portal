// Content engine, step 2: picks at most --picks stories a day and drafts them as `status: draft`
// articles for the editor. Never approves anything. Usage:
//   ANTHROPIC_API_KEY=... node scripts/engine/draft.mjs [--hours 72] [--picks 2] [--out engine-drafts.md]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import matter from "gray-matter";
import Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { z } from "zod";
import { collect, readSeen, reportHealth, healthTable, storyLine, userAgent } from "./collect.mjs";
import { pending } from "./pending.mjs";

const arg = (name, fallback) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : fallback;
};
const hours = Number(arg("hours", 72));
const picks = Math.min(Number(arg("picks", 2)), 2); // hard cap: see engine/README.md
const out = arg("out", "engine-drafts.md");
// Triage total (four scores out of 5) a story needs to be drafted. --test drafts the top story
// whatever its score, to prove the prompts and API calls work on engine pull requests.
const test = process.argv.includes("--test");
// Lowered from 10 on 2026-12-30, with the looser source rule and the evergreen fallback below.
const MIN_TOTAL = test ? 0 : 9;

const TRIAGE_MODEL = "claude-haiku-5-5";
const DRAFT_MODEL = "claude-opus-5-5";
const AUTHOR = "davide-serra";
const PILLARS = ["whats-new", "understand", "use", "live-with-it", "super-intelligence"];
const FORMATS = ["News explainer", "How-to", "Explainer"];

const root = process.cwd();
const prompt = (name) => fs.readFileSync(path.join(root, "engine/prompts", `${name}.md`), "utf8");
const summary = (text) => {
  fs.writeFileSync(out, text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text);
};

if (!process.env.ANTHROPIC_API_KEY) {
  console.log("::notice::ANTHROPIC_API_KEY is not set, so nothing was drafted. Run the dry run instead.");
  process.exit(0);
}
const client = new Anthropic();

// What the site already has, so the model can link to it and avoid duplicates.
const site = () => {
  const dir = (d) => (fs.existsSync(path.join(root, "content", d)) ? fs.readdirSync(path.join(root, "content", d)).filter((f) => f.endsWith(".md")) : []);
  const articles = dir("articles").map((f) => {
    const { data } = matter(fs.readFileSync(path.join(root, "content/articles", f), "utf8"));
    return { url: `/${data.pillar}/${f.replace(/\.md$/, "")}`, title: data.title };
  });
  const glossary = dir("glossary").map((f) => {
    const { data } = matter(fs.readFileSync(path.join(root, "content/glossary", f), "utf8"));
    return { url: `/glossary/${f.replace(/\.md$/, "")}`, term: data.term };
  });
  return { articles, glossary };
};

// Readable text of a source page, so the draft rests on the article and not only the feed summary.
async function sourceText(url) {
  try {
    const res = await fetch(url, { headers: { "user-agent": userAgent }, signal: AbortSignal.timeout(20000), redirect: "follow" });
    if (!res.ok) return "";
    const html = await res.text();
    const main = html.match(/<article[\s\S]*?<\/article>/i)?.[0] ?? html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
    return main
      .replace(/<(script|style|noscript|svg|nav|footer|header|aside|form)[\s\S]*?<\/\1>/gi, " ")
      .replace(/<\/(p|h[1-6]|li|blockquote)>/gi, "\n")
      .replace(/<[^>]+>/g, " ")
      .replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;|&rsquo;|&lsquo;/g, "'")
      .replace(/[ \t]+/g, " ").replace(/\n\s+/g, "\n").trim()
      .slice(0, 15000);
  } catch {
    return "";
  }
}

const Triage = z.object({
  stories: z.array(z.object({
    id: z.number().int(),
    reader_impact: z.number().int(),
    lasting: z.number().int(),
    we_can_add: z.number().int(),
    si_relevance: z.number().int(),
    // Plain strings: the structured-output schema can't enforce an enum, so these are checked below.
    pillar: z.string().describe(`One of: ${PILLARS.join(", ")}`),
    format: z.string().describe(`One of: ${FORMATS.join(", ")}`),
    existing: z.string(),
    related: z.string(),
    reason: z.string(),
  })),
});

const Draft = z.object({
  title: z.string(),
  dek: z.string(),
  metaTitle: z.string(),
  metaDescription: z.string(),
  shortAnswer: z.string(),
  slug: z.string(),
  sources: z.array(z.object({ title: z.string(), url: z.string() })),
  body: z.string(),
  editorNotes: z.array(z.string()),
});

async function triage(candidates, existing) {
  const list = candidates.map((s, id) =>
    `### Story ${id}\n${s.items.map((i) => `- ${i.source}${i.official ? " (the company's own announcement)" : ""}: ${i.title}${i.summary ? `\n  ${i.summary.slice(0, 300)}` : ""}`).join("\n")}`).join("\n\n");
  const res = await client.messages.parse({
    model: TRIAGE_MODEL,
    max_tokens: 8000,
    output_config: { effort: "low", format: zodOutputFormat(Triage) },
    system: prompt("triage"),
    messages: [{
      role: "user",
      content: `Existing pages on the site:\n${existing.articles.map((a) => `- ${a.url}: ${a.title}`).join("\n") || "- none yet"}\n\nCandidate stories:\n\n${list}\n\nScore every story.`,
    }],
  });
  if (res.stop_reason === "refusal" || !res.parsed_output) throw new Error(`triage failed: ${res.stop_reason}`);
  const clamp = (n) => Math.max(0, Math.min(5, n));
  return res.parsed_output.stories
    .filter((t) => candidates[t.id])
    .map((t) => ({
      ...t,
      pillar: PILLARS.includes(t.pillar) ? t.pillar : "whats-new",
      format: FORMATS.includes(t.format) ? t.format : "News explainer",
      story: candidates[t.id],
      total: clamp(t.reader_impact) + clamp(t.lasting) + clamp(t.we_can_add) + clamp(t.si_relevance),
    }));
}

async function draft(pick, existing, feedback = "") {
  const sources = await Promise.all(pick.story.items.map(async (i) => ({ ...i, text: i.text ?? await sourceText(i.link) })));
  const sourceBlock = sources.map((s, n) =>
    `<source n="${n + 1}" outlet="${s.source}"${s.official ? ' kind="company announcement"' : ""} url="${s.link}">\nHeadline: ${s.title}\n${s.text || `(Full text unavailable. Feed summary:) ${s.summary}`}\n</source>`).join("\n\n");
  const res = await client.beta.messages.parse({
    model: DRAFT_MODEL,
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "high", format: betaZodOutputFormat(Draft) },
    system: prompt("draft"),
    messages: [{
      role: "user",
      content: `Write a ${pick.format} for the "${pick.pillar}" section.\n\nWhy the editor's triage picked it: ${pick.reason}\n\n${pick.related ? `A related site page that this piece should link to and build on, not repeat: ${pick.related}\n\n` : ""}Glossary terms you can link:\n${existing.glossary.map((g) => `- ${g.term}: ${g.url}`).join("\n")}\n\nExisting site pages:\n${existing.articles.map((a) => `- ${a.title}: ${a.url}`).join("\n") || "- none yet"}\n\nSources (the only facts you may use):\n\n${sourceBlock}${feedback ? `\n\nYour previous draft failed the site's content check:\n${feedback}\nFix these problems.` : ""}`,
    }],
  });
  if (res.stop_reason === "refusal" || !res.parsed_output) throw new Error(`draft failed: ${res.stop_reason}`);
  return { draft: res.parsed_output, model: res.model, sources };
}

const romeDate = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(new Date());

function write(pick, { draft: d, sources }) {
  const allowed = new Set(sources.map((s) => s.link));
  const used = d.sources.filter((s) => allowed.has(s.url));
  const slugBase = d.slug.toLowerCase().replace(/[^a-z0-9-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70) || "draft";
  let slug = slugBase;
  for (let n = 2; fs.existsSync(path.join(root, "content/articles", `${slug}.md`)); n++) slug = `${slugBase}-${n}`;
  // Checks for the editor go to the pull request and the Telegram message, never into the text,
  // so a good draft can be published with a single /publish. Stray inline notes are moved out too.
  const inline = [];
  const body = d.body.replace(/^#\s.*\n+/, "").replace(/\s*\[EDITOR:\s*([^\]]*)\]/g, (_, n) => (inline.push(n.trim()), "")).trim();
  const checks = [...d.editorNotes, ...inline].map((n) => n.trim()).filter(Boolean);
  const data = {
    title: d.title,
    dek: d.dek,
    pillar: pick.pillar,
    format: pick.format,
    author: AUTHOR,
    datePublished: romeDate(),
    status: "draft",
    madeWith: "ai-assisted",
    metaTitle: d.metaTitle,
    metaDescription: d.metaDescription,
    shortAnswer: d.shortAnswer,
    sources: used.length ? used : sources.filter((s) => !s.official).map((s) => ({ title: `${s.source}: ${s.title}`, url: s.link })),
  };
  const file = path.join(root, "content/articles", `${slug}.md`);
  fs.writeFileSync(file, matter.stringify(`${body}\n`, data));
  return { file, slug, data, checks };
}

// The same gate CI runs. Returns this file's errors, if any.
function check(file) {
  try {
    execFileSync("node", ["scripts/check-content.mjs"], { stdio: "pipe" });
    return [];
  } catch (e) {
    const rel = `articles/${path.basename(file)}`;
    return String(e.stderr).split("\n").filter((l) => l.includes(rel));
  }
}

// Evergreen fallback (added 2026-12-30): on a day with no news draft, draft the next topic of
// engine/backlog.md, so the site keeps growing when the news is thin or the writer runs are off.
const BACKLOG = path.join(root, "engine/backlog.md");
const backlogTopics = (taken) =>
  [...fs.readFileSync(BACKLOG, "utf8").matchAll(/^- \[ \] (.+)$/gm)].map((m) => m[1].trim()).filter((t) => !taken.includes(t));

// Asks Claude, with web search, for the best pages on the topic. Only pages that the search
// actually returned are kept, then fetched here, so the draft rests on real, opened sources.
async function research(title) {
  const messages = [{
    role: "user",
    content: `We are writing a plain-English explainer for ordinary readers titled roughly: "${title}".\n\nSearch the web and pick the 4 to 6 most reliable pages to base it on: official and primary sources first (regulators, research institutes, the companies' own documentation, universities), then established newsrooms and expert explainers. Prefer recent pages, and pages with concrete facts and numbers. Skip marketing pages, forums and paywalled articles.\n\nReply with only the URLs, one per line, best first.`,
  }];
  const found = new Map();
  let res;
  for (let turn = 0; turn < 4; turn++) {
    res = await client.beta.messages.create({
      model: DRAFT_MODEL,
      max_tokens: 16000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium" },
      tools: [{ type: "web_search_20250305", name: "web_search", max_uses: 6 }],
      messages,
    });
    for (const b of res.content)
      if (b.type === "web_search_tool_result" && Array.isArray(b.content))
        for (const r of b.content) if (r.url) found.set(r.url, r.title || r.url);
    if (res.stop_reason !== "pause_turn") break;
    messages.push({ role: "assistant", content: res.content });
  }
  if (res.stop_reason === "refusal") throw new Error("research refused");
  const text = res.content.filter((b) => b.type === "text").map((b) => b.text).join("\n");
  const urls = [...new Set((text.match(/https?:\/\/[^\s)>\]"']+/g) ?? []).map((u) => u.replace(/[.,;]+$/, "")))].filter((u) => found.has(u));
  const picked = (urls.length ? urls : [...found.keys()]).slice(0, 6);
  const pages = await Promise.all(picked.map(async (link) => ({
    title: found.get(link), link, summary: "", official: false,
    source: new URL(link).hostname.replace(/^www\./, ""), text: await sourceText(link),
  })));
  return pages.filter((p) => p.text.length > 800);
}

// When the backlog runs low, Claude proposes 10 more topics for the editor to keep, reorder or delete.
async function topUpBacklog(existing) {
  const all = [...fs.readFileSync(BACKLOG, "utf8").matchAll(/^- \[[ x]\] (.+)$/gm)].map((m) => m[1]);
  const Topics = z.object({ topics: z.array(z.object({ pillar: z.string(), title: z.string() })) });
  const res = await client.messages.parse({
    model: TRIAGE_MODEL,
    max_tokens: 4000,
    output_config: { effort: "low", format: zodOutputFormat(Topics) },
    system: prompt("triage"),
    messages: [{
      role: "user",
      content: `Propose 10 new evergreen explainer topics for the site, phrased as the question or task a reader would search for. Each pillar is one of: ${PILLARS.filter((p) => p !== "whats-new").join(", ")}. Mix the pillars. Never repeat or closely overlap a topic below.\n\nTopics already in the backlog:\n${all.map((t) => `- ${t}`).join("\n")}\n\nPages already on the site:\n${existing.articles.map((a) => `- ${a.title}`).join("\n")}`,
    }],
  });
  const fresh = (res.parsed_output?.topics ?? []).filter((t) => PILLARS.includes(t.pillar) && t.pillar !== "whats-new").slice(0, 10);
  if (fresh.length) fs.appendFileSync(BACKLOG, fresh.map((t) => `- [ ] ${t.pillar}: ${t.title.trim()}\n`).join(""));
  return fresh.length;
}

// Drafts one pick, gives it one retry with the content check's errors, and records the result.
async function makeDraft(pick, existing, results) {
  const label = pick.evergreen ? "evergreen" : `triage ${pick.total}/20`;
  try {
    let made = await draft(pick, existing);
    let written = write(pick, made);
    let errors = check(written.file);
    if (errors.length) {
      fs.rmSync(written.file);
      made = await draft(pick, existing, errors.join("\n"));
      written = write(pick, made);
      errors = check(written.file);
    }
    if (errors.length) {
      fs.rmSync(written.file);
      results.push({ pick, error: `failed the content check twice: ${errors.join("; ")}` });
      return false;
    }
    results.push({ pick, ...written, model: made.model });
    console.log(`::notice::Drafted ${written.slug} (${pick.pillar}, ${label}): ${written.data.title}. Short answer: ${written.data.shortAnswer}`);
    return true;
  } catch (e) {
    results.push({ pick, error: e.message });
    console.log(`::warning::Could not draft "${pick.story.headline}": ${e.message}`);
    return false;
  }
}

const waiting = await pending();
const { feeds, items, health, stories } = await collect({ hours, fixtures: arg("fixtures", ""), skip: waiting.links });
reportHealth(health);
const candidates = stories.filter((s) => s.eligible).slice(0, 20);
const onSite = site();
// Drafts waiting in open pull requests count as existing pages, so triage doesn't repeat them.
const existing = { ...onSite, articles: [...onSite.articles, ...waiting.articles] };
const results = [];
let scored = [];
let evergreenNote = "";

if (candidates.length) {
  scored = (await triage(candidates, existing)).sort((a, b) => b.total - a.total);
  for (const t of scored.slice(0, 6)) console.log(`::notice::Triage ${t.total}/20: ${t.story.headline} (${t.existing ? `update ${t.existing}` : t.reason})`);
  for (const pick of scored.filter((t) => t.total >= MIN_TOTAL && !t.existing).slice(0, picks)) await makeDraft(pick, existing, results);
}

// Engine pull requests (--test) always try the fallback too, to prove research and drafting work.
if (!results.some((r) => r.file) || test) {
  const [topic] = backlogTopics(waiting.topics);
  if (!topic) {
    evergreenNote = "The evergreen backlog is empty, so no fallback draft was made. Add topics to engine/backlog.md.";
    console.log(`::warning::${evergreenNote}`);
  } else {
    const [pillar, ...rest] = topic.split(":");
    const title = rest.join(":").trim();
    const p = PILLARS.includes(pillar.trim()) ? pillar.trim() : "understand";
    try {
      const pages = await research(title);
      if (pages.length < 2) throw new Error(`research found only ${pages.length} readable source page(s)`);
      const pick = {
        evergreen: true, topic, pillar: p, format: p === "use" ? "How-to" : "Explainer", related: "",
        reason: `No news story qualified today, so this is the next evergreen topic from the editor's backlog: "${title}". Write a lasting explainer of 1,200 to 1,900 words that answers this for ordinary readers. It is not news: don't frame it around one announcement.`,
        story: { headline: title, items: pages },
      };
      if (await makeDraft(pick, existing, results)) {
        fs.writeFileSync(BACKLOG, fs.readFileSync(BACKLOG, "utf8").replace(`- [ ] ${topic}`, `- [x] ${topic}`));
        evergreenNote = `No news story qualified, so the engine drafted the next backlog topic: ${title}.`;
        if (!test && backlogTopics(waiting.topics).length < 4) {
          const added = await topUpBacklog(existing);
          if (added) evergreenNote += ` The backlog was running low, so ${added} new topics were added to engine/backlog.md for you to keep or delete.`;
        }
      } else evergreenNote = `The fallback draft "${title}" failed, see below.`;
    } catch (e) {
      evergreenNote = `Could not draft the backlog topic "${title}": ${e.message}`;
      results.push({ pick: { story: { headline: title } }, error: e.message });
      console.log(`::warning::${evergreenNote}`);
    }
  }
}

// The editor's checks, for the Telegram message (scripts/editor/notify.mjs).
fs.writeFileSync(path.join(root, "engine-checks.json"), JSON.stringify(Object.fromEntries(results.filter((r) => r.file).map((r) => [path.relative(root, r.file), r.checks]))));

// A summary for the "no drafts today" Telegram message (scripts/editor/quiet.mjs).
const best = scored.find((t) => !t.existing) ?? scored[0];
fs.writeFileSync(path.join(root, "engine-summary.json"), JSON.stringify({
  feeds: feeds.length,
  silentFeeds: health.filter((h) => h.parsed === 0).map((h) => h.name),
  stories: stories.length,
  candidates: candidates.length,
  minTotal: MIN_TOTAL,
  evergreen: evergreenNote,
  best: best ? { headline: best.story.headline, total: best.total, reason: best.existing ? `fits the existing page ${best.existing}` : best.reason } : null,
}));

// Drafted stories never come back; the editor rejects one by deleting its file.
const drafted = results.filter((r) => r.file);
if (drafted.some((r) => !r.pick.evergreen)) {
  const seen = readSeen();
  seen.links = [...new Set([...seen.links, ...drafted.filter((r) => !r.pick.evergreen).flatMap((r) => r.pick.story.items.map((i) => i.link))])];
  fs.writeFileSync(path.join(root, "engine/seen.json"), `${JSON.stringify(seen, null, 2)}\n`);
}

const triageRows = scored.map((t) =>
  `| ${t.story.headline.replace(/\|/g, "/")} | ${t.total} | ${t.pillar} | ${t.existing ? `update ${t.existing}` : t.reason.replace(/\|/g, "/")} |`).join("\n");

summary(`# Drafts for ${romeDate()}

${drafted.length
  ? `${drafted.length} draft${drafted.length > 1 ? "s" : ""} for the editor. Nothing is published until you comment /publish on this pull request. To drop a story, delete its file first.`
  : "No drafts today. Nothing met the bar."}
${evergreenNote ? `\n${evergreenNote}\n` : ""}
${drafted.map((r) => `## ${r.data.title}

\`${path.relative(root, r.file)}\`, ${r.data.pillar}, ${r.data.format}, ${r.pick.evergreen ? `evergreen backlog topic, ${r.pick.story.items.length} sources found by web search` : `triage ${r.pick.total}/20`}

> ${r.data.shortAnswer}

${r.checks.length ? `Worth checking:\n${r.checks.map((c) => `- ${c}`).join("\n")}` : "Nothing flagged to check."}
`).join("\n")}
${results.filter((r) => r.error).map((r) => `- Could not draft "${r.pick.story.headline}": ${r.error}`).join("\n")}

## How today's stories were judged

Read ${feeds.length} feeds and ${items.length} recent items, grouped into ${stories.length} stories; ${candidates.length} had 2+ independent outlets (or one plus the primary source) and went to triage (a draft needs ${MIN_TOTAL}/20).

| Story | Score | Section | Why |
| --- | --- | --- | --- |
${triageRows || "| none | | | |"}

<details><summary>Feed health</summary>

${healthTable(health)}

</details>

<details><summary>Single-source stories (weekly roundup candidates)</summary>

${stories.filter((s) => !s.eligible).slice(0, 10).map(storyLine).join("\n")}

</details>
`);
console.log(`::notice::${drafted.length} draft(s) from ${candidates.length} candidate(s)`);
console.log(`Wrote ${out}: ${drafted.length} draft(s).`);
