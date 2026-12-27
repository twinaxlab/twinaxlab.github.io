---
title: "Where your data is"
description: "The folders on the server, and how long things are kept."
---

Everything is on your own machines. twinax lab has no online service and sends nothing about you or your labs. [Security](/security/)

| Folder | Holds |
|---|---|
| `/var/lib/twinax/labs` | The lab files |
| `/var/lib/twinax/images` | Device images |
| `/var/lib/twinax/data` | Accounts, settings, checks, save points, history |
| `/var/lib/twinax/backups` | Backups |
| `/var/lib/twinax-agent` | Disks of the devices, on each machine |

## How long it is kept

| What | Kept |
|---|---|
| Labs, disks, save points, captures, images | Until you delete them |
| Console records | The newest 4 MB of each boot, 16 MB per device |
| Who did what in a lab | 90 days |
| Processor and memory use of devices | 7 days |

## When the disk fills up

Look at captures and save points first, then at images no lab uses. **Tools, Server status** shows how full the disk of each machine is.
