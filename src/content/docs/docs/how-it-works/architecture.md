---
title: "How it fits together"
description: "The services on the server, how a device starts and what a cable is."
---

## The services

| Service | What it does |
|---|---|
| `twinax` | The web app, the API, labs, images and accounts, and the decision where devices run |
| `twinax-agent` | Runs the devices of its machine and makes their cables. On every machine |
| `twinax-console` | Holds the consoles and records them. On every machine |

They are separate so that restarting or updating the server leaves the devices and their consoles alone.

## A start

You press **Start all**. The server writes down what should run and where. The agent on each machine reads its part, fetches missing images, prepares the disks and starts the devices, and reports back what is running. When a machine was offline for a while, it compares again and catches up. The same mechanism handles a stop, a new cable and a move.

## A device

Virtual machines run on QEMU with KVM, containers on `crun`, IOL and Dynamips as programs. Each device is a systemd unit of its own, with its own memory limit. All of them live in one group that leaves the machine its reserve.

A device's disk is a thin layer over the image. The image is never written to.

## A cable

On one machine, a cable is a pair of virtual ports joined in the Linux kernel. Between machines it is a tunnel (VXLAN), so devices see one Ethernet segment. Frames pass unchanged: VLAN tags, LACP, LLDP and spanning tree work between devices as on a real cable. Delay, loss and bandwidth are applied by the kernel's traffic control.

## The machines

Control connections between the server and the machines use mutual TLS. Each has a certificate issued when it was added. Lab traffic and text consoles between them are not encrypted, so use a trusted network, or a VPN between sites.
