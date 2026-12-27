import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import { site } from "./src/site.mjs";
import { sidebar } from "./src/docs/tree.mjs";

export default defineConfig({
  site: site.address, base: site.base, trailingSlash: "always", devToolbar: { enabled: false },
  integrations: [starlight({
    title: site.name, description: "Documentation of twinax lab.", favicon: "/favicon.png", disable404Route: true,
    customCss: ["./src/styles/docs.css"], sidebar, credits: false,
    head: [...(site.released ? [] : [{ tag: "meta", attrs: { name: "robots", content: "noindex" } }]), { tag: "meta", attrs: { property: "og:image", content: `${site.address}${site.base === "/" ? "" : site.base}/share.png?v=2` } }],
    editLink: { baseUrl: `${site.siteSource}/edit/main/` },
    components: { Header: "./src/components/Header.astro", Footer: "./src/docs/Footer.astro", PageTitle: "./src/docs/Title.astro", MobileMenuToggle: "./src/docs/Toggle.astro", Sidebar: "./src/docs/Sidebar.astro", ThemeProvider: "./src/docs/Theme.astro" },
    expressiveCode: { defaultProps: { frame: "none" }, themes: ["github-dark-default", "github-light-default"], styleOverrides: { borderRadius: "8px", codeFontFamily: "var(--mono)", uiFontFamily: "var(--body)", borderColor: "var(--line-strong)", codeBackground: "var(--code)", frames: { shadowColor: "transparent", terminalBackground: "var(--code)", editorBackground: "var(--code)" } } },
  })],
});
