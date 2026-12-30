---
title: "Add a machine"
description: "Join more computers to the server and run devices on all of them."
---

Any 64-bit Intel or AMD computer with Linux can run devices for your server. The machines do not have to be alike.

## 1. Install the machine software on it

Only the agent package is needed:

```sh
sudo apt install ./twinax-agent_*_all.deb             # Debian-based, Ubuntu-based
sudo dnf install ./twinax-agent-*.noarch.rpm          # Red Hat-based
```

To have the desktop app on it too, run the member file instead: `sh twinax-lab-desktop-member-*.run`.

## 2. Add it

On the server open **Machines**, choose **Add machine** and type its address, such as `192.168.1.20`. The two exchange certificates, and control connections between them are encrypted from then on. Lab traffic and text consoles between them are not encrypted, so use a trusted network, or a [VPN between sites](/docs/admin/network/#machines-in-different-networks). The machine appears in the list with its processor, memory and devices.

![The Machines page with three machines](../../../../assets/shots/machines.png)

### When it cannot be added

| twinax lab says | What to do |
|---|---|
| The agent is not running | Install the package from step 1, or start it: `sudo systemctl start twinax-agent` |
| It does not answer | Check the address, that the machine is on, and that its firewall lets TCP 8491 in |
| It does not answer as a twinax lab agent | Something else uses that port there. Install the package from step 1 |
| There is no route to it | This server has no way to that network. See [machines in different networks](/docs/admin/network/#machines-in-different-networks) |
| It is paired with another master | Run `sudo twinax-agent unpair` on it, then restart the agent |
| It stopped accepting new pairings | An installed machine can be added for 30 minutes. Restart the agent: `sudo systemctl restart twinax-agent` |
| It was removed from a cluster | Run `sudo twinax-agent pair` on it, then add it again |
| Its clock is more than 5 minutes off | Correct the time on it, then add it again |
| It is added and has not answered yet | It cannot reach the server. Check that the server's firewall lets TCP 8491 in |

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
