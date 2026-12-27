---
title: "Containers"
description: "Run any container image as a device."
---

Containers start in a second or two and use little memory. twinax lab pulls and runs them itself; Docker is not needed.

## Get an image

Open **Images**, choose **Containers**, type a name, choose **Search**, then **Install**. For another registry, write the full name, such as `quay.io/frrouting/frr:10.2.1`. A private registry needs a sign-in: **Images, More, Private registries**.

An image saved to a file with `docker save` can be uploaded like any other.

## Use it

Add a **Container from a Docker image** device and choose the image in its details. Its ports are `eth0`, `eth1` and so on. The console is the program the image starts. **Container shell** opens a shell beside it.

Give it an address in its startup config, or from its shell:

```sh
ip addr add 192.168.1.20/24 dev eth0
ip route add default via 192.168.1.1
```

What you change in the container's files stays until you wipe the device.
