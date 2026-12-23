---
title: "From containerlab or netlab"
description: "Import a containerlab or netlab topology as a lab you can draw on."
---

## containerlab

Open **Move labs here** on the Labs page and choose **A project file** for a `.clab.yml`.

| In the file | In the lab |
|---|---|
| Nodes of kind `linux` and `ceos` | Containers with the same image, memory and processor limit |
| Virtual machines built with vrnetlab (`cisco_iol`, `cisco_vios`, `arista_veos` and the others twinax lab runs) | The same device, with the image of that type on the server whose name ends in the topology's tag, else the newest one |
| Links between nodes | Cables on the same interfaces |
| `bridge` nodes and `macvlan` links | A switch, and a cloud |
| `startup-config` and `binds` | Startup configs and files |

If the topology points to files beside it, copy the folder to the server and choose **A path on this server**, so that they are found.

Nodes of kinds twinax lab has no device for, such as SR Linux, are left out and named. Add a similar device from the [device list](/devices/) and cable it in. A virtual machine whose type has no image on the server comes without one: [add the image](/docs/images/upload/), then choose it in the device's settings.

A container here runs its image's own command with the image's environment, so `env` and `exec` are not applied. The notes after the import list their values, so you can type the commands on the container's console.

The images are fetched from their registry after the import. A cEOS image comes from Arista: [upload it](/docs/images/upload/) yourself.

## netlab

On the Labs page choose **Import** and pick the topology, a `.yml` file.

Devices, links and address pools come from the file. twinax lab plans the addresses, and OSPF if the topology uses it, and writes them into the startup configs. Read them in **Configs** before you start.

Other modules, such as BGP and VLANs, are named after the import. Configure those on the devices or in their startup configs.
