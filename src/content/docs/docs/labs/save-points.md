---
title: "Save points"
description: "Save a whole lab at one moment, running devices included, and return to it."
---

A save point holds the topology and the disks of every device. For a running virtual machine it holds the memory as well, so the device comes back exactly where it was, with its sessions and tables.

## Take one

Choose **Save point** in the header, give it a name and choose **Take save point**. The popup shows how much space it needs and how much is free. The lab keeps running.

## Go back

Choose **Lab, Restore save point** and **Restore** beside the one you want. The present state is saved as a save point first, so a restore can be undone too.

![The save points of a lab](../../../../assets/shots/savepoints.png)

## Good to know

- A save point belongs to the devices on this server. Devices that run on another machine of a cluster are not part of it.
- A running virtual machine stands still while its memory is written, longer on a busy server. A routing neighbour whose hold time runs out meanwhile, such as 40 seconds in OSPF, drops the session and builds it again by itself.
- To save one device only, take a [snapshot](/docs/devices/snapshots/).
- Save points take disk space. Delete old ones from the same list.
- For configurations in text form, use the [lab's history](/docs/labs/history/) or a [config set](/docs/devices/config-sets/).
