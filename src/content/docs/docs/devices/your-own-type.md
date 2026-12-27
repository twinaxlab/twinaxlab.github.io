---
title: "Your own device type"
description: "Add a device that is not in the list, or save your preferred settings for one that is."
---

Open **Images, Device types** and choose **New device type**.

1. **Start from** the type closest to your device. For an unknown appliance take the generic QEMU type.
2. **Name** it as you want to read it in the list.
3. Set the processors, memory, ports and the **Console**: text for a serial console, screen for one that draws its own display.
4. Choose **Create**.
5. The table now shows **Its image folders**: which image names belong to the type. [Upload an image](/docs/images/upload/) for it, and the type is in the device list for everyone. [How images are named](/docs/images/names/)

## If the device does not come up

| What you see | Try |
|---|---|
| The console stays empty | The other kind of console |
| No disk found | Another disk name: `virtioa`, `hda` or `sataa` |
| Ports missing | `e1000` or `vmxnet3` as the network card, under Advanced |
| Stops during boot | More memory. Check the vendor's minimum |

## Share it

**Export** writes the type to one file. A network card or memory you changed on a device is not in it: write it into the file, as `qemu_nic` and `ram` under `defaults`. On another server choose **Images, More, Import a device type**. If it works well, [add it to twinax lab](/docs/devices/contribute/) for everyone.
