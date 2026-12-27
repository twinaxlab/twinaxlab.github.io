---
title: "Convert, save and shrink images"
description: "Use VMware and VirtualBox disks, save a prepared device as an image, and free disk space."
---

## VMware and VirtualBox disks

Upload a `.vmdk`, `.vdi`, `.vhd`, `.vhdx` or a whole `.ova`. The server converts it to qcow2 and gives the disks of an appliance their names in order.

If a converted device stops during boot, it may miss the driver for the disk. Rename the disk to `hda.qcow2` or `sataa.qcow2`, or install the VirtIO driver in the guest first.

## Save a device as an image

Prepare a device once and use it everywhere:

1. Install, configure and stop the device.
2. Right-click it and choose **Save as image**.
3. Give the version a name, such as `15.9-lab-ready`.

The new image appears in the device list. The original image stays as it was.

:::tip
Remove what must be unique before saving: SSH keys, machine IDs, licences and the host name.
:::

## Open a disk

**Disk files**, on a stopped device or an image, lets you browse the disk, read and edit text files, and upload or download files of up to 512 KB. It is the quickest way to repair a guest that no longer boots.

## Shrink

**Images**, an image, **Shrink** compresses it and keeps every byte the device sees. **Also drop the free space inside its filesystems** saves more; the server offers it when no lab uses the image.

## Remove

**Images**, an image, **Remove** deletes an image that no device needs. Every machine of the cluster deletes its copy within ten minutes, and the space is free again.
