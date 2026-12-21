import { releases } from "../../data/releases.mjs";
import { site, to } from "../../site.mjs";
const x = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const at = (p) => new URL(to(p), site.address).href;
export const GET = () => new Response(`<?xml version="1.0" encoding="utf-8"?>
<rss version="2.0"><channel><title>twinax lab releases</title><link>${at("releases/")}</link><description>New versions of twinax lab</description>
${releases.map((r) => `<item><title>twinax lab ${r.version}</title><link>${at(`releases/${r.version}/`)}</link><guid>${at(`releases/${r.version}/`)}</guid>${r.date ? `<pubDate>${new Date(r.date).toUTCString()}</pubDate>` : ""}<description>${x([r.intro, ...r.highlights].join(". "))}</description></item>`).join("\n")}
</channel></rss>`, { headers: { "Content-Type": "application/rss+xml" } });
