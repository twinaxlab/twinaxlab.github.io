---
title: "Add a machine"
description: "Join more computers to the server and run devices on all of them."
---

Any 64-bit Intel or AMD computer with Linux can run devices for your server. The machines do not have to be alike.

## 1. Install the machine software on it

Only the agent package is needed:

```sh
sudo apt install ./twinax-agent_*_all.deb             # Debian, Ubuntu
sudo dnf install ./twinax-agent-*.noarch.rpm          # Fedora
```

## 2. Add it

On the server open **Machines**, choose **Add machine** and type its address, such as `192.168.1.20`. The two exchange certificates, and from then on every connection between them is encrypted and verified. The machine appears in the list with its processor, memory and devices.

![The Machines page with three machines](../../../../assets/shots/machines.png)

## 3. Start a lab

Nothing changes in the way you work. The server [places the devices](/docs/cluster/placement/), and cables between machines work like any other. An image goes to a machine when a device there needs it.

## The network between them

A wired network of 1 Gbit/s or better is recommended. The agent package opens these ports when a firewall is running:

| Port | For |
|---|---|
| TCP 8491 | Control |
| UDP 4789, 4790 | Cables between machines |
| TCP 49200 to 49299 | Moving devices |

A machine reachable only through a VPN works too: add it by its address there.

## IOL on more than one machine

Each machine needs [its own licence key](/docs/images/iol/#enter-the-key).
