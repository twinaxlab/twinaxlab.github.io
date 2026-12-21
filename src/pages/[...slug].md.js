import { getCollection } from "astro:content";

// every documentation page as Markdown, for "Copy as Markdown"
export const getStaticPaths = async () => (await getCollection("docs")).map((e) => ({ params: { slug: e.id }, props: { e } }));
export const GET = ({ props: { e } }) => new Response(`# ${e.data.title}\n\n${e.data.description ? e.data.description + "\n\n" : ""}${e.body.replace(/^import .*\n/gm, "").trim()}\n`, { headers: { "content-type": "text/markdown; charset=utf-8" } });
