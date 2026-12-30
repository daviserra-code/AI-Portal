// Sends the editor a short Telegram message on a day the content engine drafted nothing,
// so a quiet day never looks like a broken engine. Reads engine-summary.json from draft.mjs.
// Needs TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID; without them it does nothing.
// Usage: node scripts/editor/quiet.mjs [summary-file]
import fs from "node:fs";

const token = process.env.TELEGRAM_BOT_TOKEN;
const chat = process.env.TELEGRAM_CHAT_ID;
if (!token || !chat) {
  console.log("::notice::Telegram is not set up (TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID), so no message was sent.");
  process.exit(0);
}

let sum = {};
try { sum = JSON.parse(fs.readFileSync(process.argv[2] || "engine-summary.json", "utf8")); } catch {}

const esc = (s) => String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const lines = ["☕ <b>AI-Portal: no drafts today</b>"];
if (sum.feeds) {
  lines.push(sum.candidates
    ? `The engine ran fine. ${sum.candidates} of ${sum.stories} stories had enough sources (2+ independent outlets, or one plus the primary source), but none reached ${sum.minTotal}/20.`
    : `The engine ran fine. None of today's ${sum.stories} stories had enough sources.`);
  if (sum.best) lines.push(`Best: <i>${esc(sum.best.headline)}</i>, ${sum.best.total}/20 (${esc(sum.best.reason)})`);
  if (sum.silentFeeds?.length >= 5) lines.push(`⚠️ ${sum.silentFeeds.length} of ${sum.feeds} feeds returned nothing: ${esc(sum.silentFeeds.join(", "))}`);
}
// Since 2026-12-30 the engine drafts a backlog explainer when no news qualifies, so an empty day
// means that fallback failed too. Say so with a sound, not silently.
const loud = Boolean(sum.evergreen);
if (loud) lines.push(`⚠️ ${esc(sum.evergreen)}`);

const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ chat_id: chat, text: lines.join("\n"), parse_mode: "HTML", disable_web_page_preview: true, disable_notification: !loud }),
});
const body = await res.json().catch(() => ({}));
if (!body.ok) {
  console.log(`::warning::Telegram refused the message: ${body.description ?? res.status}. Check TELEGRAM_CHAT_ID and that you have messaged the bot at least once.`);
  process.exit(0);
}
console.log("Telegram message sent.");
