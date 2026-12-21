---
title: "When a machine fails"
description: "What happens to a lab when a machine goes offline, and how to continue."
---

## A machine is lost

The server marks it **unreachable** after 30 seconds of silence and **offline** after 90. Its devices are shown as unreachable; the rest of the lab keeps running.

If the machine comes back, its devices are still there.

If it does not, open **Machines** and choose **Start them on another machine**. The devices start from the copy the server holds. Machines send the server what changed on their devices' disks every few minutes, and the list says how old each copy is. Work done after the last copy is not in it.

## The server is lost

The app is unavailable until the server is back. Devices on the other machines keep running for 10 minutes. If the server returns in that time, it finds them again and nothing was interrupted.

After 10 minutes each machine stops its devices and keeps their disks. Start them again when the server is back.

For a dead server, install a new one and [restore a backup](/docs/admin/backups/#restore). Keep that backup on another computer.

## A machine or the server restarts

When the server is restarted or shut down from its system, it tells the other machines first, and they stop their devices. Once it is up again, every device that was running starts again by itself, on every machine. The same goes for a single machine that restarts.

Restarting only the `twinax` service leaves the devices running. [Restarts and power cuts](/docs/admin/restarts/)
