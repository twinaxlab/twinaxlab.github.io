---
title: "Import and export"
description: "Export a lab as a file, import one, and write labs for GNS3, containerlab, netlab and EVE-NG."
---

## Export

**Lab, Export lab file** downloads the lab as one YAML file. It holds the topology, the notes and pictures, the startup configs, the cable conditions, the workbook with its checks and experiments, and the config sets. Images, device disks and passwords for console logins stay on the server.

**Tools, Automation, Download it for another tool** writes a GNS3 project, a containerlab topology or a netlab topology, and lists what the other format cannot hold. **Download as .unl** writes a lab for EVE-NG or PNETLab.

## Import

The **Labs** page has two buttons, **Import** and **Move labs here**. Which one to use depends on the file:

| File | Button | What it is |
|---|---|---|
| `.yaml` | Import | A twinax lab file |
| `.unl` | Import | A lab from EVE-NG or PNETLab |
| `.zip`, `.tar.gz` | Import | An archive of `.unl` or twinax labs, with their folders |
| `.yml` | Import | A netlab topology. Devices, addresses and OSPF are planned from it |
| `lab.conf` | Import | A Kathará lab, with its machines and links |
| `.json` | Import | A lab written for the API |
| `.gns3project` | Move labs here | A portable GNS3 project, with the disks inside it |
| `.clab.yml` | Move labs here | A containerlab topology |

A file can be up to 200 MB. If something could not be taken over, the app names it after the import.

## Move a whole server

To bring everything from EVE-NG, PNETLab or GNS3, with images, accounts and the disks of the devices, see [Move to twinax lab](/docs/migrate/overview/).
