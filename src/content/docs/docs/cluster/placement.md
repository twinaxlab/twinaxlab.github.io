---
title: "Where devices run"
description: "How the server chooses a machine, and how to choose one yourself."
---

When you start devices, the server looks for machines that can run them and have the memory. Among those it prefers a machine that already holds the image, then one that already runs the device's neighbours, then the one with the most free memory.

Containers, IOL and Dynamips devices can go to a machine without KVM. Virtual machines need one that has it.

## Choose yourself

In a device's **Properties**, **Runs on** takes a machine or **Automatic**. Pin a device when it needs a network card of one machine, or when you compare processors.

## See where they are

The **Devices** view of a lab has a column for the machine. **Machines** shows processor, memory and the number of devices for each.

## The reserve

Every machine keeps some memory and one processor core for itself, so its own system stays responsive when labs are full. When a device finds no machine with room, it stays off, the others start, and the status line gives the reason.

## Take a machine out

**Stop placing devices here** keeps the machine in the cluster and gives it no new devices. Move or stop the ones it has, and it is free for maintenance. **Place devices here again** ends this. **Remove machine** takes it out of the list; you can add it back by its address.
