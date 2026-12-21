---
title: "How images are named"
description: "The folder and file name that connects an image to its device type."
---

Every image has a name made of its type and a version:

```text
vios-15.9.3M8
└┬─┘ └──┬───┘
type   version, any text you like
```

The part before the first dash has to be the name of the type, shown under each device on the [Devices page](/devices/). After it, letters, digits, `.`, `_`, `+` and `-` are allowed.

## The disk's name

Inside the image, the disk's file name tells the device how the disk is connected:

| File | Connected as |
|---|---|
| `virtioa.qcow2` | VirtIO. The usual choice |
| `hda.qcow2` | IDE |
| `sataa.qcow2` | SATA |
| `scsia.qcow2` | SCSI |
| `cdrom.iso` | CD |

A second disk ends in `b`: `virtiob.qcow2`. The upload fills in the right name for each type, so you rarely choose it.

## Where images are

```text
/var/lib/twinax/images/qemu/<type>-<version>/virtioa.qcow2
/var/lib/twinax/images/iol/bin/<name>.bin
/var/lib/twinax/images/dynamips/<name>.image
```

You can copy images there over SSH instead of uploading them. An image whose name is not allowed is marked on the Images page.
