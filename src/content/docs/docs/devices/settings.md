---
title: "Device settings"
description: "Memory, processors, ports, console, image and the machine a device runs on."
---

Pick a device and open **Details** at the side. The fields come from its type: name, image, memory, processors, number of ports, console and symbol. **Advanced** has the rest, such as the network card model and the QEMU options.

A Mac needs one more thing in its QEMU options: the check text of your own Mac's hardware, added to `-device isa-applesmc` as `,osk="..."`. twinax lab does not ship it, and Apple's licence allows macOS on Apple computers only. A Mac device of a lab made before version 1.0 needs it added too: without it, macOS stops while it starts.

A running device has to be stopped for most changes. The panel says so and offers **Stop**.

## Things to know

- **Image**: a device writes its changes on top of its image. After choosing another image, [wipe](#wipe) the device: it does not start over a disk made from the old one.
- **Ports**: add them while the device is stopped. Names follow the type, for example `Gi0/0` on vIOS and `eth0` on FRRouting.
- **MAC address**: right-click, **Custom MAC** sets the address of the first port. The others count up from it.
- **Runs on**: **Automatic** lets the server choose. Pick a machine to keep the device there. [Placement](/docs/cluster/placement/)
- **Modules**: a Dynamips 3725 or 7206VXR takes a module in each slot.

## Addresses and use

The side panel lists the addresses a device uses on each cable, IPv4, IPv6 and MAC, read from the traffic it sends. **Live** draws its processor, memory and traffic over the last hour, day or week, and gives the time of its last boot.

## Wipe

**Wipe** clears the device's own disk. At its next start it boots like a new device and reads its [startup config](/docs/devices/startup-configs/). Anything you saved on it is gone, so the app asks first.

## Stop, reload, wipe

| Command | Its disk | Its running state |
|---|---|---|
| Stop | Kept | Lost, as when you pull the power |
| Reload | Kept | The device restarts |
| Wipe | Cleared | The device is stopped first |
