---
title: "Start problems"
description: "What the messages mean when a device does not start."
---

A device that did not start has the reason under its name. Point at it to read the whole sentence.

| Under the device | What to do |
|---|---|
| Image missing | [Upload the image](/docs/images/upload/), or choose one you have in the device's details |
| Not enough memory | Stop devices, lower the memory of some, or [add a machine](/docs/cluster/add-a-machine/) |
| Disk full | Delete images or labs you no longer need on that machine, then start the device again |
| Over your memory limit, over your processor limit | Your account has a limit. Stop another device or ask an administrator to raise it |
| QEMU not installed, no container runtime | The install could not fetch its packages. On that machine run `sudo apt install qemu-system-x86 qemu-utils crun` (Red Hat-based: `sudo dnf install qemu-kvm qemu-img crun`), then restart `twinax-agent` |
| No virtualisation here | Turn on virtualisation in the BIOS, or [nested virtualisation](/docs/start/virtual-machine/) in your hypervisor |
| Licence refused | For IOL, [enter the key](/docs/images/iol/#enter-the-key) of that machine |
| Console in use | Another program on that machine holds the console's port. Stop that program, then start the device again |
| Machine not answering | [When a machine fails](/docs/cluster/when-a-machine-fails/) |
| Stopped on its own | Read what it printed, as below |

## It starts and stops again

Pick the device and open **Show what it printed**: the reason is in the last lines most of the time. If it is not there, start the device again and watch its console.

- **Kernel panic or "no bootable device"**: the disk is connected the wrong way. [Disk names](/docs/images/names/#the-disks-name)
- **Stops after a minute**: too little memory for this version. Compare with the vendor's minimum.
- **Restarts for ever**: some firewalls restart once or twice at the first boot. Give them ten minutes before you change anything.

## A virtual machine is very slow

Check for `/dev/kvm` on the machine it runs on. Without it a virtual machine is emulated, many times slower, or does not start.

## It worked before

Something on the device's own disk may be damaged. Restore a snapshot, or **Wipe** the device to start again from the image. A wipe deletes what was saved on the device.
