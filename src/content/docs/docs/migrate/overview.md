---
title: "Move to twinax lab"
description: "Bring labs, images, accounts and device disks from EVE-NG, PNETLab, GNS3, containerlab or netlab, and lab files from Cisco Modeling Labs."
---

You can bring one lab or a whole server. The old one is only read, so it stays as it was and you can go back to it.

| You have | What comes | How |
|---|---|---|
| EVE-NG or PNETLab server | Labs, images, device disks, accounts, your own templates | [From its disk](/docs/migrate/eve-ng-and-pnetlab/) |
| `.unl` labs from either one | Topology, notes, pictures, startup configs | [Import the files](/docs/migrate/eve-ng-and-pnetlab/#only-some-labs) |
| GNS3 2.2 or 3 | Projects with device disks, configs and images | [From the server or a file](/docs/migrate/gns3/) |
| containerlab topology | Containers, cEOS and virtual machines, links, startup configs | [Import the file](/docs/migrate/containerlab-and-netlab/) |
| netlab topology | Devices, links and address pools | [Import the file](/docs/migrate/containerlab-and-netlab/#netlab) |
| Cisco Modeling Labs (CML) lab file | Devices, links, startup configs | [Import the file](/docs/labs/import-export/#cisco-modeling-labs) |

## A good order

1. [Install twinax lab](/docs/start/install/) on a new server or a virtual machine. Leave the old one running.
2. Bring one lab you know well. Start it and check it.
3. Stop the devices on the old server and bring the rest.
4. Keep the old server until you have worked on the new one for a while.

## What you see before the copy

twinax lab lists the devices, disks and images it will bring, and names everything that will be different, before it copies anything. After the copy it compares each file with the original.

## Go the other way

A lab can leave twinax lab as well, as a GNS3 project, a containerlab or netlab topology, or a `.unl` file. [Export](/docs/labs/import-export/#export)
