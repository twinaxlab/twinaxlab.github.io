# twinaxlab.github.io

The website and documentation of twinax lab, a network emulation platform for network and security engineers.

Built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build). Every push to `main` builds and publishes the site.

## Run it

Node.js 22.12 or newer:

```sh
npm ci
npm run dev       # http://localhost:4321
npm run build     # writes dist/
```

## Where things are

| Folder | Holds |
|---|---|
| `src/content/docs/docs/` | The documentation, one Markdown file per page |
| `src/docs/tree.mjs` | The order of the documentation. A page not named there stops the build |
| `src/pages/` | The other pages |
| `src/data/` | Features, devices, labs, questions and release notes |
| `src/assets/shots/` | Pictures of the app |
| `public/labs/` | The lab files people download |

After a build, `python3 scripts/links.py` checks every link.

## Licence

Apache-2.0. The name twinax lab and its logo are trademarks of the project's owner.
