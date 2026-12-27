---
title: "Move a device"
description: "Send a running device to another machine."
---

Pick a running device, open **Details** at the side and choose **Move to another machine**. The list shows the machines that can take it, with what will happen and how long it should take.

| It says | What happens |
|---|---|
| **Keeps running** | A live move. Its memory and disk are copied, then it switches over |
| **Restarts there, cables back in about 1 s** | The disk is copied while the device still runs, then it restarts on the other machine. A device that writes to its disk all the time cannot be moved this way: after about two and a half minutes the move is called off, the device keeps running where it was, and you can choose the quick move |
| **Restarts there** | A quick move. The device stops here and starts there, with its disk and configuration |

A live move needs processors that are close enough: the same maker, and features the running guest already uses. The server compares them and offers a live move only where it works. Other devices, and all containers, IOL and Dynamips devices, use the quick move.

Cables follow the device. You can cancel a move while it is copying.

A snapshot is part of the disk on the machine where it was taken, and a move carries only the present state. A device's snapshots, and its part of a save point, are deleted by the move. The list says so before you confirm.
