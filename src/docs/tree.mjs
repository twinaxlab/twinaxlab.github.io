// The documentation's tree: group, folder, pages in reading order. A page named here with no file, or a file not named here, stops the build.
export const tree = [
  ["Start", "start", ["what-it-is", "requirements", "install", "desktop-app", "virtual-machine", "first-sign-in", "first-lab"]],
  ["Migrate", "migrate", ["overview", "eve-ng-and-pnetlab", "gns3", "containerlab-and-netlab"]],
  ["Labs", "labs", ["manage", "editor", "drawing", "import-export", "save-points", "history", "share", "appearance"]],
  ["Devices", "devices", ["add", "settings", "startup-configs", "config-sets", "snapshots", "containers", "switches", "chassis", "your-own-type", "contribute"]],
  ["Images", "images", ["names", "upload", "sources", "convert", "iol", "ready-made"]],
  ["Consoles", "consoles", ["browser", "screens", "own-programs", "web-pages"]],
  ["Cables and networks", "cables", ["draw", "quality", "capture", "outside", "serial"]],
  ["Practice", "practice", ["workbook", "checks", "experiments", "groups-and-timer", "example-labs"]],
  ["Cluster", "cluster", ["add-a-machine", "placement", "move-a-device", "when-a-machine-fails"]],
  ["Administration", "admin", ["people", "class", "backups", "update", "logs", "restarts", "network", "https"]],
  ["Automation", "automation", ["api", "command-line", "inventory", "api-reference"]],
  ["How it works", "how-it-works", ["architecture", "lab-file", "limits", "data"]],
  ["Help", "help", ["troubleshooting", "start-problems", "bug-report", "glossary"]],
];
export const sidebar = tree.map(([label, folder, pages], i) => ({ label, collapsed: i > 1, items: pages.map((p) => `docs/${folder}/${p}`) }));
