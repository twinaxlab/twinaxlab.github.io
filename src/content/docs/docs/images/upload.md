---
title: "Upload an image"
description: "Add a device image from your browser."
---

1. Open **Images** and drop the file on the page, or choose **Add an image**.
2. Choose the **Device type**. The app proposes a name from the file; change the version if you like.
3. Optionally paste the vendor's **SHA-256** under **Advanced**. The server compares it after the upload.
4. Start the upload. You can keep working; the app tells you when it is done.

![The Images page with the images installed on a server](../../../../assets/shots/images.png)

Accepted files: `.qcow2`, `.img`, `.raw`, `.vmdk`, `.vdi`, `.vhd`, `.vhdx`, `.ova`, `.iso`, IOL `.bin`, Dynamips `.image` and `.bin`, and container archives. Other disk formats are [converted](/docs/images/convert/) on the way in. A zipped file has to be unpacked first.

## Images with several files

vMX, SR OS and others come as several disks. Choose all the files at once and give each its disk name.

## Where to get images

From the vendor, with your support account or a trial. Vendors that offer a free lab image include Arista (vEOS and cEOS), Juniper (vJunos) and MikroTik (CHR).

## Missing images

When you open a lab that needs an image you do not have, the status line at the bottom says **Missing images**. Choose it to see the names and upload each one from there.
