---
title: "Backups"
description: "Save labs, accounts and settings, on this server and on another machine."
---

Open **Settings, Backups**.

## What a backup holds

Every lab file with its configurations and workbook, the accounts, and the server's settings. **Include images** adds your device images. The disks of the devices are not in it: export configurations you want to keep, or save a prepared device as an image.

## Make backups

- **Back up now** makes one at once. **Download** saves it to your computer.
- **Every day** makes one at the time you set and keeps the last few.

Files are in `/var/lib/twinax/backups`.

## Copies on another machine

A backup on the same disk does not survive that disk. The other machine needs an SSH server and `rsync`.

1. Under **Copies on another machine (SSH)** enter an address such as `backup@192.168.1.5:/backups/twinax`.
2. Add the key shown there to `~/.ssh/authorized_keys` of that account.
3. **Test connection**, choose a time for every day, and **Save**.

Each copy is complete, and only what changed takes new space.

## Restore

Stop all devices, then choose **Restore** beside a backup. Labs and accounts go back to that moment. The present state is saved first.

On a new server, install twinax lab, copy the backup file into `/var/lib/twinax/backups`, and restore it from the same page.

To restore from the other machine, open **Restore an off-server copy by hand**. It gives the commands with the saved address filled in; put the date of the copy in place of `<snapshot>`.
