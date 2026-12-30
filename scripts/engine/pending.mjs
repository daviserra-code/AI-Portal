// Work that sits in open pull requests and is not on main yet: drafted articles, links already
// drafted (engine/seen.json) and backlog topics already ticked. Without this the engine drafted
// the same story again every day while an earlier drafts PR waited (five encryption drafts in
// December). Needs GH_TOKEN or GITHUB_TOKEN and GITHUB_REPOSITORY; without them it returns nothing.
import matter from "gray-matter";

export async function pending() {
  const token = process.env.GH_TOKEN || process.env.GITHUB_TOKEN;
  const repo = process.env.GITHUB_REPOSITORY;
  const none = { articles: [], links: [], topics: [] };
  if (!token || !repo) return none;
  const api = async (path, raw = false) => {
    const res = await fetch(`https://api.github.com/repos/${repo}/${path}`, {
      headers: { authorization: `Bearer ${token}`, accept: raw ? "application/vnd.github.raw+json" : "application/vnd.github+json" },
      signal: AbortSignal.timeout(20000),
    });
    if (!res.ok) throw new Error(`GitHub ${res.status} on ${path}`);
    return raw ? res.text() : res.json();
  };
  try {
    const prs = await api("pulls?state=open&per_page=100");
    const out = { articles: [], links: new Set(), topics: new Set() };
    for (const pr of prs) {
      const files = await api(`pulls/${pr.number}/files?per_page=100`);
      for (const f of files) {
        if (f.filename === "engine/backlog.md")
          for (const line of (f.patch ?? "").split("\n")) {
            const m = line.match(/^\+- \[x\] (.+)$/);
            if (m) out.topics.add(m[1].trim());
          }
        if (f.filename === "engine/seen.json" && f.status !== "removed") {
          const seen = JSON.parse(await api(`contents/${f.filename}?ref=${pr.head.sha}`, true));
          for (const l of seen.links ?? []) out.links.add(l);
        }
        const art = f.filename.match(/^content\/articles\/(.+)\.md$/);
        if (art && f.status === "added") {
          const { data } = matter(await api(`contents/${f.filename}?ref=${pr.head.sha}`, true));
          out.articles.push({ url: `/${data.pillar}/${art[1]}`, title: `${data.title} (draft waiting in PR #${pr.number})` });
        }
      }
    }
    return { articles: out.articles, links: [...out.links], topics: [...out.topics] };
  } catch (e) {
    console.log(`::warning::Could not read open pull requests, so drafts waiting there may be repeated: ${e.message}`);
    return none;
  }
}
