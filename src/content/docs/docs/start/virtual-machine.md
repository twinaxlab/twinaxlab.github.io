---
title: "Install in a virtual machine"
description: "Run the server inside VMware, VirtualBox, Hyper-V or KVM on your computer."
---

The server runs in a virtual machine as long as that machine can start virtual machines of its own. This is called nested virtualisation, and it is off by default in most programs.

## Create the machine

- Any Debian-based, Ubuntu-based or Red Hat-based server system, 64-bit.
- Half of your computer's processors and memory. 8 GB is a comfortable start.
- A disk of 60 GB or more, on an SSD.
- A bridged network card, so other computers can reach the server. In VMware, NAT is enough if only your own computer does. In VirtualBox, NAT hides the machine from your computer too: use bridged.

## Turn on nested virtualisation

Do this while the virtual machine is off.

**VMware Workstation**: in the machine's settings open Processors and tick **Virtualize Intel VT-x/EPT or AMD-V/RVI**.

**VirtualBox**: open Settings, System, Processor and tick **Enable Nested VT-x/AMD-V**. If the box is grey, run:

```sh
VBoxManage modifyvm "name of the machine" --nested-hw-virt on
```

**Hyper-V**, in PowerShell as administrator:

```powershell
Set-VMProcessor -VMName "name of the machine" -ExposeVirtualizationExtensions $true
```

**KVM with virt-manager**: in the machine's CPU settings choose **host-passthrough**.

## Check it

Inside the virtual machine:

```sh
ls /dev/kvm
```

If the file is there, [install the server](/docs/start/install/). If it is missing on Windows, another feature may be holding the processor's virtualisation: turn off Memory Integrity under Windows Security, Device security, Core isolation, and restart.

Containers, IOL, Dynamips and the PC simulator run without `/dev/kvm`. Virtual machines need it.
