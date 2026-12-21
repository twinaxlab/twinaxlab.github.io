// look.mjs OUT WIDTH path [path ...] : full-page pictures of the built site (astro preview on 4321), to look at it. BROWSER=firefox, THEME=light.
import * as browsers from "playwright";
const [out, width, ...paths] = process.argv.slice(2);
const b = await browsers[process.env.BROWSER || "chromium"].launch(), p = await b.newPage({ viewport: { width: +width, height: +width < 600 ? 844 : 900 }, reducedMotion: "reduce", colorScheme: process.env.THEME || "dark" });
for (const path of paths) {
  await p.goto(`http://localhost:4321/${path}`, { waitUntil: "networkidle" });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); } scrollTo(0, 0); await Promise.all([...document.images].map((i) => i.decode().catch(() => {}))); });
  const wide = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  await p.screenshot({ path: `${out}/${(path.replace(/\W+/g, "-").replace(/^-|-$/g, "") || "home")}-${width}.png`, fullPage: true });
  console.log(path || "home", wide > 0 ? `SCROLLS SIDEWAYS by ${wide}` : "ok");
}
await b.close();
