---
title: "Move a device"
description: "Send a running device to another machine."
---

Pick a running device, open **Properties** at the side and choose **Move**. The list shows the machines that can take it, with what will happen and how long it should take.

| Move | What happens |
|---|---|
| **Live** | The device keeps running. Its memory and disk are copied, then it switches over |
| **Quick** | The device stops here and starts there, with its disk and configuration |

A live move needs processors that are close enough: the same maker, and features the running guest already uses. The server compares them and offers a live move only where it works. Other devices, and all containers, IOL and Dynamips devices, use the quick move.

Cables follow the device. You can cancel a move while it is copying.
