---
title: "Requirements"
description: "What the server needs, and how to work out the size for your labs."
---

## The server

- A 64-bit Intel or AMD processor with hardware virtualisation (Intel VT-x or AMD-V) turned on in the BIOS.
- A Debian-based, Ubuntu-based or Red Hat-based distribution, such as Debian, Ubuntu, Linux Mint, Fedora, Rocky Linux or AlmaLinux. For another distribution with systemd there is a [tar archive](/docs/start/install/#other-distributions).
- Python 3.10 to 3.14, which these systems include.
- Root access for the installation.

Check virtualisation from a terminal. A number above zero is what you want:

```sh
grep -c -E 'vmx|svm' /proc/cpuinfo
```

## Memory and disk

Add up the memory of the devices you want to run at the same time. The [Devices page](/devices/) gives the starting value of each type. Leave some for the machine: twinax lab keeps a tenth of the memory, 1.5 GB at least, away from labs.

| Lab | Memory of its devices |
|---|---|
| Six FRRouting routers and four PCs | under 2 GB |
| Eight vIOS routers and four vIOS-L2 switches | 12 GB |
| Two FortiGates, two vEOS switches and a Windows server | 18 GB |

Identical devices can share memory, which lowers these figures. It is on from the start; **Settings, System, Memory** switches it off for the server.

A device writes only its changes to disk, so ten routers use one copy of the image. Plan for your images plus 20 GB, on an SSD.

## Your computer

A Windows or Linux PC with the [desktop app](/docs/start/desktop-app/), or any computer with a browser based on Chromium, such as Chrome, Edge or Brave. It needs a network connection to the server.

The server can also be on the same computer: installed directly on Linux, or in a [virtual machine](/docs/start/virtual-machine/) on Windows.
