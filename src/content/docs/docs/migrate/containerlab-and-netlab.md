---
title: "From containerlab or netlab"
description: "Import a containerlab or netlab topology as a lab you can draw on."
---

## containerlab

Open **Move labs here** on the Labs page and choose **A project file** for a `.clab.yml`.

| In the file | In the lab |
|---|---|
| Nodes of kind `linux` and `ceos` | Containers with the same image, memory and processor limit |
| Links between nodes | Cables on the same interfaces |
| `bridge` nodes and `macvlan` links | A switch, and a cloud |
| `startup-config` and `binds` | Startup configs and files |

If the topology points to files beside it, copy the folder to the server and choose **A path on this server**, so that they are found.

Nodes of other kinds, such as SR Linux and the virtual machines built with vrnetlab, are left out and named. Add those from the [device list](/devices/) and cable them in.

Environment variables and `exec` commands are named too, so you can put them in the container's startup config.

The images are fetched from their registry after the import. A cEOS image comes from Arista: [upload it](/docs/images/upload/) yourself.

## netlab

On the Labs page choose **Import** and pick the topology, a `.yml` file.

Devices, links and address pools come from the file. twinax lab plans the addresses, and OSPF if the topology uses it, and writes them into the startup configs. Read them in **Configs** before you start.

Other modules, such as BGP and VLANs, are named after the import. Configure those on the devices or in their startup configs.
