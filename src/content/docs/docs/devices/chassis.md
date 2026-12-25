---
title: "Chassis of several machines"
description: "Run a Juniper vMX or a distributed Nokia SR OS as one device."
---

Some virtual routers are made of more than one virtual machine. twinax lab runs them as one device: you place it once, cable its ports, and the machines behind it are wired to each other for you.

| Device | The machines inside |
|---|---|
| **vMX** | A control plane (VCP) and a forwarding plane (VFP) |
| **SR OS**, distributed | A control card (CPM), and a line card (IOM) for each eight ports |

## Prepare the images

Each part has its own image, under its own type name. Both parts of a vMX have to be of the same release.

| Device | Images |
|---|---|
| vMX | `vmxvcp-<version>` with the VCP's disks, `vmxvfp-<version>` with the VFP's disk |
| SR OS | `timoscpm-ng-<version>`, or `timoscpm-<version>` for older releases. The line cards use it too |

SR OS also needs a licence from Nokia, in the device's **Properties**. Nokia ties it to the UUID of the machine: enter the one your licence names under **Machine UUID**.

## Use it

- **Console** opens the control part, where you configure the router.
- **Part consoles** at the side open the others, for a card that does not come up.
- Start, stop, wipe and snapshots act on the whole device.

The parts need memory of their own, so look at the sum in the device's properties before you place several.
