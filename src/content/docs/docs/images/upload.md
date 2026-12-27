---
title: "Upload an image"
description: "Add a device image from your browser."
---

1. Open **Images** and drop the file on the page, or choose **Add an image**.
2. Choose the **Device type**. The app proposes the **Image name** from the file; change it if you like.
3. Optionally paste the vendor's **SHA-256** under **Advanced**. The server compares it after the upload.
4. Start the upload, and keep this page open until it is done. To work meanwhile, open the app in another window.

![The Images page with the images installed on a server](../../../../assets/shots/images.png)

Accepted files: `.qcow2`, `.img`, `.raw`, `.vmdk`, `.vdi`, `.vhd`, `.vhdx`, `.ova`, `.iso`, IOL `.bin`, Dynamips `.image` and `.bin`, and container archives. The app sees by its name that a `.bin` such as `c7200-...bin` is for Dynamips; for another name open **Advanced** and choose the **File kind**. Other disk formats are [converted](/docs/images/convert/) on the way in. A zipped file has to be unpacked first.

If the server cannot convert an uploaded disk, for example because its own disk is full, the Images page says why and keeps the upload. Choose **Try again** once the cause is gone, or **Delete the upload** to free the space.

## Images with several files

vMX, SR OS and others come as several disks. Choose all the files at once and give each its disk name.

## Where to get images

From the vendor, with your support account or a trial. Vendors that offer a free lab image include Arista (vEOS and cEOS), Juniper (vJunos) and MikroTik (CHR).

## Missing images

When you open a lab that needs an image you do not have, the status line at the bottom says how many are missing. Choose it to see the names. **Get it** fetches a free image, such as the FRR router's. For an image that one of your image sources offers, it opens the Images page at that image. Upload the others from there.
