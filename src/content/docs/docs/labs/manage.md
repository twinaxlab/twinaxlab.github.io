---
title: "Manage your labs"
description: "Create, find, copy, move and delete labs on the Labs page."
---

The **Labs** page lists every lab you can open, in folders. **All labs**, **Running** and **Trash** are at the top.

![The Labs page](../../../../assets/shots/labs-page.png)

## Create one

Choose **New lab**, give it a name and a folder, and the empty drawing opens. **New folder** makes a folder in the one you are looking at.

## Find one

**Find a lab** searches the names in all folders. Switch between **List** and **Pictures**; a picture shows the topology. The list says when each lab changed, how many devices run and who has it open.

## Copy, move, delete

Right-click a lab or open its menu:

| Command | What it does |
|---|---|
| **Rename**, **Move to folder** | Work while the lab's devices are stopped |
| **Clone** | Makes a copy with the same topology, startup configs, cable quality, workbook and config sets. The disks start empty |
| **Export lab file** | Downloads it. [Import and export](/docs/labs/import-export/) |
| **Put in the trash** | Takes it off the list |

A lab in the **Trash** can be restored to its folder. **Empty trash** deletes for good, with the disks of its devices.

## Leave a lab

Closing a lab, or the browser, does not stop it. Its devices run until you choose **Stop all**. The **Running** tab shows every lab that still uses the server.

## Tell others what the lab is

**Lab, Lab details** holds the author, a version, a description and a page of formatted text for the people who will use it. All of it travels in the lab file.

## Start over

**Lab, Reset lab** stops and wipes every device, loads a [config set](/docs/devices/config-sets/) if you choose one, and starts the lab again.
