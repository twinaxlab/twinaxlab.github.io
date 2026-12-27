---
title: "Built-in switches"
description: "Ethernet, Frame Relay and ATM switches and a hub, with no image and no licence."
---

| Device | Use it for |
|---|---|
| **Switch** (unmanaged, in the tool row) | One segment that several devices share |
| **Ethernet switch** | VLANs: access, trunk and dot1q tunnel ports |
| **Ethernet hub** | Every port sees every frame |
| **Frame Relay switch** | DLCIs between serial ports |
| **ATM switch** | Virtual circuits between serial ports |
| **Open vSwitch** | OpenFlow labs, where a machine has Open vSwitch installed |

## Ethernet switch ports

Pick the switch and open **Details** at the side. Under **Switch ports**, set how many ports it has. For each port choose:

- **Access**, with its VLAN.
- **Trunk**, with the VLANs it carries and its native VLAN.
- **Dot1q tunnel**, with the outer VLAN.

Changes apply at once. The switch learns addresses and forwards; it does not run spanning tree. For spanning tree, EtherChannel or a CLI, use a real switch image such as vIOS-L2.

## Open vSwitch

Add it from the arrow beside **Switch**. At the side, enter the controller, such as `tcp:192.0.2.10:6653`, choose the OpenFlow version, and choose what happens when no controller answers: **Switch by itself**, or **Drop frames**.
