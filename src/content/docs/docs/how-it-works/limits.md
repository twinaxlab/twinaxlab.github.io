---
title: "Limits"
description: "The numbers to know when you plan a large lab."
---

| What | Limit |
|---|---|
| Devices in one lab | 255 |
| Accounts with running labs | 256 |
| Size of an imported lab file | 200 MB |
| Checks in one lab | 200 |
| Experiments in one lab | 50 |
| Length of one capture | 1 hour, or 10 million packets |
| Delay and jitter on a cable | 60 seconds |
| Bandwidth limit on a cable | 10 Gbit/s |
| Console record | 4 MB per boot, 16 MB per device |
| Lab activity | 90 days |

There is no limit on the number of labs, images or machines.

## Two labs at once

One account can run several labs at the same time. Every device has a console port of its own, so two labs may use the same device numbers.

## What does not travel

- Save points stay on the server.
- A lab file holds the names of images, not the images.
- Quality, capture and pulling a cable work on Ethernet cables, not on serial ones.

## Browsers and processors

The app runs in any browser based on Chromium. The server runs on 64-bit Intel and AMD processors.
