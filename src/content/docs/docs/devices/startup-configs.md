---
title: "Startup configs"
description: "Give a device its configuration before its first boot, or generate the basics for the whole lab."
---

## Write one

Right-click a device and choose **Startup config**. Paste or type the configuration in the syntax of the device and save. The device reads it at its first boot. If it has booted before, [wipe](/docs/devices/settings/#wipe) it to make it read the text.

A FortiGate and an ASAv read theirs from a small disk that twinax lab attaches at the first boot. Nothing is typed on their console.

Some types have several files, one tab each: an FRRouting router has `frr.conf` and `daemons`, a Linux host has `user-data` and `meta-data`. Each tab says how the file reaches the device. **Back to its type's** undoes your changes.

:::note
Turn on more FRRouting protocols in `daemons`: change `vrrpd=no` to `vrrpd=yes`, for example.
:::

## Generate them

**Configs, Config sets, Day-0 files, Plan the addresses** writes a startup config for every device that has none: host name, port descriptions and an address on each cable. Choose the ranges, choose `/30` or `/31` between routers, and look at the **Preview** before you choose **Write to N devices**. **Route the whole lab (OSPF)** adds OSPF area 0 on every addressed router port.

It never writes passwords or users.

## Keep what you configured

What you type on a console is saved on the device's own disk with the device's own command, such as `write memory`. To keep it as text in the lab, use **Configs, Export device configs**. The app reads the running configuration of each device over its console. If a device asks for a login, enter it once under **Console login** at the side.

- **Boot from saved configs**: devices start with the exported text at their next first boot.
- **Boot from scratch**: devices start without it.
- **Delete saved configs**: removes the text from the lab.
