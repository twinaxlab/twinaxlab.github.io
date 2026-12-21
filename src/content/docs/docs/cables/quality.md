---
title: "Cable quality"
description: "Add delay, loss and a speed limit to a cable, in one direction or both."
---

Right-click a cable and choose **Quality**. Select several cables first to set them together.

| Setting | Range |
|---|---|
| Delay | 0 to 60,000 ms |
| Jitter | 0 to 60,000 ms |
| Loss | 0 to 100 % |
| Bandwidth | up to 10 Gbit/s, entered in kbit/s |
| Duplicate, Reorder, Corrupt | 0 to 100 %, under **More** |

The setting applies at once to a running lab. A badge on the cable shows it.

![The Quality popup of a cable with delay, jitter, loss and bandwidth](../../../../assets/shots/quality.png)

## Directions

**Direction** sets both ways, or one. 50 ms in each direction adds 100 ms to a round trip; the popup works it out for you. Different values for each way make an asymmetric link, such as DSL or satellite.

## Starting points

| Name | Delay | Jitter | Loss | Bandwidth |
|---|---|---|---|---|
| Office LAN | 1 ms | 0 | 0 | no limit |
| Wi-Fi | 5 ms | 3 ms | 0.5 % | no limit |
| 4G | 50 ms | 15 ms | 1 % | 20 Mbit/s |
| Satellite | 600 ms | 30 ms | 1 % | 10 Mbit/s |
| Lossy WAN | 40 ms | 10 ms | 5 % | no limit |
| Congested | 100 ms | 40 ms | 1 % | 1 Mbit/s |

Save your own values with **Save as profile**. They appear in the same list, and [experiments](/docs/practice/experiments/) can use them.

**Turn off** takes the values off the cable and keeps them for later. With **Every device on this switch or cloud** the setting covers all the cables of a segment.

Quality works on Ethernet cables. Serial cables do not have it.
