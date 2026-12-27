// The one place for what changes from release to release, and for the project's addresses.
export const site = {
  name: "twinax lab",
  address: "https://twinaxlab.github.io",
  base: "/",
  version: "1.0",
  released: "27 December 2026",          // the release date, written on the day it goes out
  source: "https://github.com/twinaxlab/twinax-lab",               // the platform's code
  siteSource: "https://github.com/twinaxlab/twinaxlab.github.io",  // this site, for "Suggest a change" in the docs
  // what a server needs: measured with the labs of this site (docs/start/requirements says how)
  needs: [["Processor", "2 cores, Intel or AMD, with virtualisation", "8 cores or more"], ["Memory", "4 GB", "32 GB or more"], ["Disk", "20 GB", "200 GB or more on SSD"],
          ["System", "Debian-based, Ubuntu-based or Red Hat-based Linux, 64-bit", "Debian-based, Ubuntu-based or Red Hat-based Linux, 64-bit"], ["Browser", "Any Chromium-based browser", "Any Chromium-based browser"]],
  nav: [["Features", "features/"], ["Devices", "devices/"], ["Labs", "labs/"], ["Documentation", "docs/"], ["Community", "community/"], ["Releases", "releases/"]],
};
export const to = (path = "") => import.meta.env.BASE_URL.replace(/\/?$/, "/") + path;
