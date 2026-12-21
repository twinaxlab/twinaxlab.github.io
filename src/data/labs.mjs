// The labs scripts/labs.py has run green and written, in the order of the library.
const files = import.meta.glob("./labs/*.json", { eager: true });
const order = ["static-routes", "ospf-areas", "bgp-two-providers", "dhcp-nat", "vrrp-first-hop", "slow-wan", "leaf-spine-evpn", "vlans-trunks", "spanning-tree", "access-lists", "ipsec-site-to-site", "firewall-dmz"];
export const labs = Object.values(files).map((m) => m.default).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
