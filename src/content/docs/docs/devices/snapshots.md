---
title: "Snapshots"
description: "Save one device and put it back."
---

Right-click a device and choose **Snapshots**. Give the snapshot a name and choose **Take snapshot**.

| Device | What the snapshot holds |
|---|---|
| Running virtual machine | Disk and memory. It continues exactly where it was |
| Stopped virtual machine | Disk |
| Container | Its files |
| IOL, PC simulator | Its saved configuration |

**Restore** puts the device back. What it holds now is lost, so take another snapshot first if you may want it.

In a cluster, only devices that run on the server itself can be saved; [move](/docs/cluster/move-a-device/) one there first.

Deleting a device deletes its snapshots. Wiping a virtual machine deletes them too, because they are kept in its disk; those of other devices stay and can be restored after a wipe. For the whole lab at one moment, take a [save point](/docs/labs/save-points/). To use a prepared device in other labs, [save it as an image](/docs/images/convert/#save-a-device-as-an-image).
