---
title: "Restarts and power cuts"
description: "What happens to running labs when the server restarts, sleeps, loses power or fills its disk."
---

## The service restarts

Restarting `twinax` or installing an update leaves the devices running. A start or stop that was under way is finished when the service is back.

## The server restarts

The devices that were running start again by themselves when the server is up. A device you had stopped stays stopped, and so does one that had crashed.

They start from their disks. What was in memory is gone, as on real equipment, so save your configurations first. To keep the memory of virtual machines, take a [save point](/docs/labs/save-points/).

## The power fails

Labs, accounts and settings are written so that a power cut leaves either the old version or the new one, never half a file. Devices start again as after a restart. Their own disks are in the state the guest system had written.

## The server sleeps

Devices on the server continue when it wakes up. Machines of a cluster freeze their devices until then, for up to 30 minutes.

## A device stops on its own

It is marked on the drawing as **Stopped on its own**, with the last lines it printed. It is not started again, so you can read why. [Start problems](/docs/help/start-problems/)

## The disk fills up

- A backup checks the free space first and stops before the disk is full. A save point shows the space it needs.
- An upload that does not fit is refused with that reason.
- Captures warn when the disk is nearly full.

**Tools, Server status** shows the free space of each machine. [Where your data is](/docs/how-it-works/data/)

## Something was undone by mistake

Restoring a backup or a save point keeps the present state first, so you can go back to it. An update that does not come up is replaced by the previous version.
