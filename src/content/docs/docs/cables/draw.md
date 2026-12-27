---
title: "Cables"
description: "Connect devices, pull a cable, and move it while everything runs."
---

Choose **Cable**, click a device, click the other one, and pick a port on each. Ports in use are marked. Press Escape to put the tool down.

## While the lab runs

Ethernet cables can be added, moved and deleted while the devices run. [Serial cables](/docs/cables/serial/) count from the next start. The ports come up on both sides, as when you plug in a real cable.

Right-click a cable for the rest:

| Command | What the devices see |
|---|---|
| **Pull cable** | The port goes down |
| **Plug cable back** | The port comes up |
| **Stop traffic** | The port stays up and nothing arrives |
| **Resume traffic** | Packets flow again |
| **Move to another switch** | The port comes up on the other segment |
| **Delete** | The port goes down, and the cable is gone |

**Stop traffic** is the harder fault to find: the interface looks fine, and only the protocol's own timers notice.

## What the drawing shows

A moving streak marks a cable with traffic. Pulled cables, cables with a quality setting and cables being captured have their own marks. Choose which of these you see under **Settings, Appearance, Shown on the drawing**.

:::note
IOL, Dynamips routers and the PC simulator cannot notice a pulled cable, and **Pull cable** says so. Use **Stop traffic**, or shut the interface down.
:::
