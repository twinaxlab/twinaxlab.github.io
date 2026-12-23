---
title: "Config sets"
description: "Keep several configurations of one lab, switch between them and compare them."
---

A config set is the startup config of every device in the lab, saved under a name. Use one for the starting point of an exercise, one for the solution, and one for each variant you test.

## Save a set

Open **Configs, Config sets**, type a name and choose **Save set**. With **Read the running configs first** on, the app collects the running configuration from each device, about a minute per device. Without it, the set holds the configs already saved in the lab.

## Switch to a set

**Apply** puts the set's texts into the lab as startup configs. They take effect at the next first boot. To do everything in one step, choose **Lab, Reset lab**: it stops and wipes every device, applies the set you choose, and starts them again.

## Send commands to running devices

**Push config** types a set of commands into a running device. It can also run after each boot.

A lab's config sets go with it: **Clone** copies them, and **Export lab file** writes them into the file, so the lab imported from it has them too.

## Compare

**Compare two sets** shows the lines that differ, device by device.

![Two config sets compared line by line](../../../../assets/shots/config-sets.png)
