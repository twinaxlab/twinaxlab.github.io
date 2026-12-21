---
title: "Screens and remote desktops"
description: "Work with devices that draw their own display."
---

Firewalls with a graphical installer, Windows and desktop Linux open with their screen instead of a text console. Double-click the device as usual.

| Console kind | What you get |
|---|---|
| **Screen (VNC)** | The display of the virtual machine, from the BIOS on |
| **Screen (RDP)** | The remote desktop of the guest itself, once it is on in the guest |
| **Screen (SPICE)** | The display, in a SPICE viewer on your computer |

Choose the kind in the device's properties while it is stopped.

## Remote desktop

For Windows, start with **Screen (VNC)**, install the system, turn on Remote Desktop and set a password. Then change the console to **Screen (RDP)**. It follows the size of your window and shares the clipboard.

## Nothing on the screen

A device with a serial console shows an empty screen, and a device with a screen shows an empty text console. Change the console kind and start it again.
