---
title: "Your own device type"
description: "Add a device that is not in the list, or save your preferred settings for one that is."
---

Open **Images, Device types** and choose **New device type**.

1. **Start from** the type closest to your device. For an unknown appliance take the generic QEMU type.
2. **Name** it as you want to read it in the list.
3. Set the processors, memory, ports and the **Console**: text for a serial console, screen for one that draws its own display.
4. **Its image folders** says which image names belong to it. [How images are named](/docs/images/names/)

Choose **Create**, and the type is in the device list for everyone.

## If the device does not come up

| What you see | Try |
|---|---|
| The console stays empty | The other kind of console |
| No disk found | Another disk name: `virtioa`, `hda` or `sataa` |
| Ports missing | `e1000` or `vmxnet3` as the network card, under Advanced |
| Stops during boot | More memory. Check the vendor's minimum |

## Share it

**Export** writes the type to one file. Another server imports it on the same page. If it works well, [send it to us](/community/#devices) and it becomes part of the next version.
