---
title: "Image sources"
description: "Lists of images the Images page offers, and how each image is installed."
---

The Images page offers every image named by the lists under **Settings, Image sources**. twinax lab's own list is always first. It holds only images we have run on twinax lab, each with its publisher's checksum.

## Add a source

Under **Settings, Image sources**, paste the address of a list and choose **Add**. The server reads it at once and again once a day. **Read again** reads every source now. A source that cannot be read keeps its last list, with the reason beside it.

A source is one `http` or `https` address of:

| Kind | What it is |
|---|---|
| A twinax list | A JSON file in twinax lab's own format (below) |
| An appliance file | A `.gns3a` file: a device's settings and its images |
| An archive | A `.zip` or `.tar.gz` holding such files, such as a whole appliance repository |
| A repository page | `https://github.com/owner/name`, read as its archive |

The GNS3 appliance registry works as a source: add `https://github.com/GNS3/gns3-registry`. Images built for other processors than x86-64 are left out.

## How an image is installed

- **Install**: every file of the image has a direct download. The server fetches it, unpacks it if it comes zipped, checks its size and MD5 checksum, converts the disk if needed and puts the image in place whole. A file that does not match is never installed.
- **Get it from the vendor** and **Upload**: the vendor hands the file out only to its customers. Download it with your account, then choose **Upload**. The upload opens filled with the image name and device type, and the server checks the file against the list's checksum.
- Container images are pulled from their registry, as from the container search.

## A device type twinax does not have

An appliance file also carries the device's settings: memory, processors, network cards, console and port names. When twinax has no device type for it, the image says so; choose **Add as a device type**, then **Install**.

You can also import an appliance file directly: **Images, More, Import a device type**, then choose the `.gns3a` file. Its versions are listed in the same window, each with **Install** or **Upload**.

## Containers from any registry

On the **Images** page choose **Containers**. In the search, type a full name with its registry, such as `ghcr.io/owner/image:tag` or `quay.io/owner/image`, and choose **Install**. For a private registry, add its sign-in under **Images, More, Private registries** first.

## The twinax list format

```json
{
  "format": "twinax-images/1",
  "images": [
    {"template": "mikrotik", "type": "qemu", "version": "7.25.3",
     "product": "MikroTik RouterOS CHR", "vendor": "MikroTik", "vendor_url": "https://mikrotik.com/download",
     "files": [{"file": "chr-7.25.3.img", "md5": "abe4329327893b3ba95fb807b221e94e", "size": 134217728,
                "dest": "hda.qcow2", "url": "https://download.mikrotik.com/routeros/7.25.3/chr-7.25.3.img.zip",
                "compression": "zip"}]}
  ]
}
```

`template` is the device type, `version` becomes the image name (`mikrotik-7.25.3`). Each file needs `file`, `md5` and `size`; `url` makes it downloadable, without it the image is a vendor download. `compression` is `zip`, `gzip`, `bzip2` or `xz`. `dest` is the disk name in the image folder. `type` is `qemu`, `iol`, `dynamips` or `docker` (a container gives `image` instead of files).
