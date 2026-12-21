---
title: "Images the server fetches"
description: "FRRouting, Debian and the service containers, and where they come from."
---

The tiles marked **Get** in the device list are fetched by your server the first time you ask.

| Type | Source |
|---|---|
| FRR router | FRRouting's own registry, `quay.io/frrouting/frr` |
| Linux host | Debian 12 cloud image, `cloud.debian.org` |
| DNS, RADIUS, syslog | Built on your server from Alpine packages |
| VyOS, Arista cEOS | The tile explains how to get the image from its maker |

The Debian image is checked against its published checksum, and the FRRouting image is fetched by its digest, so you get the exact build we tested.

## Without internet access

Fetch the images on a server that has it, then copy them. The Debian image is a folder under `/var/lib/twinax/images/qemu/`. Container images can be saved with `docker save` on any computer and uploaded on the Images page.

If the server reaches the internet through a proxy, enter it under **Settings, System, Outbound proxy**.
