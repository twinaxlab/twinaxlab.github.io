---
title: "What twinax lab is"
description: "A server that runs network devices, and a web app to cable them together and work on them."
---

twinax lab runs the operating systems of routers, switches, firewalls and servers as virtual machines and containers. You draw a topology in the browser, start it, and work on the consoles as you would on the real equipment.

## The parts

- **The server** (`twinax-master`) serves the web app, keeps your labs, images and accounts, and decides where each device runs.
- **The machine software** (`twinax-agent`) runs the devices. The server has it too, so one machine is enough to begin. Install it on more machines when you want more room.
- **The app** opens in the browser, with nothing to install, or in its own window with the [desktop app](/docs/start/desktop-app/) for Windows and Linux.

## What runs in a lab

| Kind | Examples |
|---|---|
| Virtual machines, on QEMU and KVM | vIOS, vEOS, FortiGate, vSRX, Linux, Windows |
| Cisco IOL | L2 and L3 images, with your licence key |
| Dynamips | 1710, 3725 and 7206VXR |
| Containers | FRRouting, cEOS, any image from a registry |
| Built in | Ethernet switch, hub, Frame Relay switch, ATM switch, PC simulator |

The [Devices page](/devices/) lists every definition. You bring the vendor's image; FRRouting, Debian and the built-in devices are ready without one.

## Words used here

A **lab** is a topology with its devices, cables, notes and tasks. A **device** is one node of it. A **type** is the definition a device starts from. An **image** is the disk or program the device boots. A **machine** is a computer that runs devices.

Next: [requirements](/docs/start/requirements/), then [install](/docs/start/install/).
