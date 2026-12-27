---
title: "From EVE-NG or PNETLab"
description: "Move a whole EVE-NG or PNETLab server, or import single labs from it."
---

twinax lab reads the old server's disk and copies what it finds into place. You do this in a terminal on the new server, as an administrator of it.

## What comes

- **Labs**, in the same folders, with their notes, pictures and startup configs
- **Images**: QEMU, IOL with its licence file and Dynamips
- **The disks of your devices**, so a router starts with the configuration you saved on it
- **Accounts**, with their passwords and roles
- **Your own templates**, as device types

## Before you start: container images

Container images do not come with the disk. Those from Docker Hub are downloaded again when you need them. Save the ones you built yourself on the old server while it still runs:

```sh
sudo docker images                                  # the names
sudo docker save my-image:1.0 -o my-image.tar
```

Copy the `.tar` files away and [upload them](/docs/images/upload/) to the new server.

## 1. Attach the old disk

Stop the devices on the old server, then shut it down. Attach its disk to the new server and mount it for reading:

```sh
lsblk -f                                  # find the partition of the old system
sudo mkdir -p /mnt/old-disk
sudo mount -o ro /dev/sdb2 /mnt/old-disk  # your partition here
```

If `lsblk` shows `LVM2_member`, run `sudo vgchange -ay` and mount the volume it lists under `/dev/mapper/`.

### The old server is a virtual machine

Copy its `.qcow2` or `.vmdk` file to the new server and mount the file:

```sh
sudo apt install libguestfs-tools         # Red Hat-based: sudo dnf install libguestfs
sudo mkdir -p /mnt/old-disk
sudo guestmount --ro -a old-server.vmdk -i /mnt/old-disk
```

## 2. List what comes

```sh
cd /opt/twinax
sudo python3 -m movein.copystep /mnt/old-disk
```

This writes nothing. Read `failed` and `notes` in the answer: they name what needs your attention.

## 3. Copy

```sh
sudo python3 -m movein.copystep /mnt/old-disk --do
```

Every file is compared with the original by its SHA-256. A file that already exists on the new server is never overwritten; the old copy is set aside and named.

You can run the command again. It brings what changed on the old disk since the last time, so you can copy early and catch up on the day you switch.

Then release the disk with `sudo umount /mnt/old-disk`, or `sudo guestunmount /mnt/old-disk` for a virtual disk.

## 4. After the copy

- **IOL**: the licence key belongs to a host name. [Enter the key](/docs/images/iol/#enter-the-key) of the new server.
- **Clouds**: a cloud follows its network if the new server is on it. Otherwise it becomes a private network, and you [connect it](/docs/cables/outside/) again.
- **Sign-in**: people use their old name and password. If a password was stored in a form that cannot be carried over, the list names the account and you give it a new one.
- **One lab, several users**: twinax lab keeps one running copy per lab. It takes the disks that were used last and sets the others aside.

The old server's own settings, home folders, icons and stock templates stay behind. twinax lab has its own.

## Only some labs

Export the labs on the old server as `.unl` files or as one archive. On the **Labs** page choose **Import** and pick the `.unl`, `.zip` or `.tar.gz`. An archive keeps its folders.

This brings the topology, notes, pictures and startup configs. The disks of the devices are not in such a file, so save the running configs into the lab before you export it, and [upload the images](/docs/images/upload/) you need.
