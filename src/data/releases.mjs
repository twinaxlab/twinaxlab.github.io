// One entry per version, newest first: its page, the feed and the home page read this.
export const releases = [
  {
    version: "0.4.0", date: "",           // the date is written on release day
    intro: "The first public version of twinax lab.",
    highlights: ["Virtual machines, IOL, Dynamips and containers in one lab", "Consoles, VNC screens and RDP desktops in the browser", "Packet capture on any cable, read in the browser or in Wireshark",
      "Labs that carry their tasks, checks and experiments", "A cluster of Linux machines, added by IP address"],
    parts: [
      ["Labs", ["Labs are readable YAML files with their topology, configs, drawing and workbook.", "Migration from EVE-NG, PNETLab, GNS3, containerlab and netlab, and export to the same formats.", "Save points keep the disks and the memory of running virtual machines.", "Every saved change is kept in the lab's history, with an optional copy on a Git server."]],
      ["Devices", ["172 device definitions.", "Containers run without Docker.", "FRRouting router, Debian host, DNS, RADIUS and syslog servers, and Ethernet, Frame Relay and ATM switches are ready to use.", "Startup configs, address planning and config sets."]],
      ["Consoles and captures", ["Text consoles keep everything a device printed since it started.", "VNC, SPICE and RDP, in the browser or in your own program.", "Captures with filters, time limits and decoding in the browser."]],
      ["Cables", ["Delay, jitter, loss, bandwidth, duplicates, reordering and corruption for each direction.", "Stop the traffic of a cable, or pull it, while the lab runs."]],
      ["Cluster and administration", ["Devices are placed on the machine with room and can be moved while they run.", "Three roles, with folder, memory, processor and date limits for each account.", "Backups, signed updates and logs in the browser."]],
      ["Automation", ["API with 37 calls and its own OpenAPI description.", "The twinax command, and an Ansible inventory of a lab."]],
    ],
  },
];
export const latest = releases[0];
