---
title: "From GNS3"
description: "Bring GNS3 projects with their disks, configs and images."
---

twinax lab reads projects of GNS3 2.2 and 3. Open **Move labs here** on the Labs page; it needs an administrator account.

![A GNS3 project listed before it is brought over](../../../../assets/shots/migrate.png)

## From the GNS3 server

1. Choose **A GNS3 server** and enter its address, such as `http://192.168.1.10:3080`, with its user and password if it has them.
2. Choose **List what comes** and pick a project.
3. Read the list, then choose **Bring the lab**.

If a project uses other computes, their files come along. For GNS3 2.2, open such a project in GNS3 first.

## From a file

In GNS3 choose **File, Export portable project** and turn on **Include base images**. In twinax lab choose **A project file** and pick the `.gns3project`.

For a project that is already on the server's disk, choose **A path on this server**.

## What comes

| In GNS3 | In twinax lab |
|---|---|
| QEMU VM | The same machine, with its own disk, memory, processors, network cards and MAC addresses |
| Dynamips c1700 (chassis 1710), c3725, c7200 | Dynamips, with its NVRAM and flash files |
| IOU | IOL, with its NVRAM |
| Docker | A container with its volumes. Its image is fetched after the import |
| VPCS | PC simulator, with its startup file |
| Ethernet switch, hub, Frame Relay and ATM switch | The same, built in |
| Cloud and NAT | A cloud on the same card, if the new server has it. Otherwise a network inside the lab |
| Notes and shapes | On the drawing |

Your configurations come with the devices, because they are saved on those disks.

## What does not

- Nodes of VirtualBox, VMware and TraceNG
- Dynamips platforms and chassis other than those above, such as 2600, 3745 and 1721
- Pictures on the drawing
- The running memory of a device: it starts from its disk

The list names each one before you copy.

## Appliances

Your appliance files and the GNS3 appliance registry work as an [image source](/docs/images/sources/): add `https://github.com/GNS3/gns3-registry` under **Settings, Image sources**, or import one `.gns3a` file under **Images, More, Import a device type**.

