---
title: "The editor"
description: "Find your way around a lab, add devices, cable them and start them."
---

## The screen

- **The header** has the lab's name, how many devices run, the search, **Save point**, **Stop all** and **Start all**.
- **The row below** has four menus (Lab, Configs, View, Tools), the drawing tools, the three views and the zoom.
- **The side panel** opens when you pick a device or a cable. It holds consoles, details, captures and activity.

![A lab of 16 devices in the editor](../../../../assets/shots/editor.png)

## Add devices

Choose **Device** and search by name or kind. Click a tile to add the device, or drag it to its place. Pin the list to keep it open while you place several devices. A tile without its image tells you so; [add the image](/docs/images/upload/) first.

## Cable them

Choose **Cable**, click the first device and then the second, and pick the ports. You can do this while the devices run: the port comes up on both sides. For a segment that several devices share, add a **Switch** and cable each device to it.

## Start and stop

**Start all** starts the whole lab. To start some of it, drag a frame around the devices, right-click and choose **Start**. If an image is missing, that device stays off, the rest start, and the line at the bottom counts the missing images: choose it to see which.

## Three views of one lab

**Topology** is the drawing. **Devices** is a table with the state, machine, memory and image of each device. **Cables** lists every cable with its ports. Use the tables in a large lab to sort and to act on many rows.

## Undo and search

Moves, cables, notes and shapes can be undone with **Ctrl+Z** and done again with **Ctrl+Y**. Adding a device is undone by deleting it. Deleting one cannot be undone, because its disk goes with it, so the app asks first.

**Ctrl+K** opens the search. Type the name of a device or a command and press Enter.

## Lock a lab

**Lab, Lock lab** stops every change to the drawing. Devices still start, stop and open their consoles. Use it for a lab that others only run.
