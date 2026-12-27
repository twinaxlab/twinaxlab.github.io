---
title: "Cisco IOL"
description: "Add your IOL images and their licence key."
---

IOL runs Cisco IOS as a program, so a router needs little memory and starts in seconds. You need your own images and the licence key that goes with them.

## Add the image

Upload the `.bin` file on the **Images** page as **IOL**. Keep `L2` or `L3` in the name: it decides whether the device is drawn as a switch or a router.

## Enter the key

An IOL key belongs to the host name of a machine.

1. Open **Machines**.
2. In the row of the machine choose **Add IOL key**.
3. Type the 16 characters of the key for the host name shown there.

Every machine that should run IOL needs its own key. A machine without one is left out when IOL devices are placed.

## Ports

Ports come in groups of four. A router with one Ethernet group and one serial group has `e0/0` to `e0/3` and `s1/0` to `s1/3`. Set the number of groups in the device's details.

## If it does not start

Pick the device: the side panel says why, with the whole reason under **Details**. **Its licence was not accepted** means the key is missing for that machine or was made for another host name.
