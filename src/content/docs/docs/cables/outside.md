---
title: "Connect a lab to the outside"
description: "Give a lab internet access, or join it to your own network."
---

Add a **Cloud** from the tool row and choose where it leads. Then cable a device to it.

## Internet, through the NAT cloud

Choose the **NAT cloud**. Devices get an address by DHCP in `172.29.129.0/24` and reach the internet through the server. Nothing outside can start a connection to them.

On a Cisco router:

```text
interface GigabitEthernet0/0
 ip address dhcp
 no shutdown
```

**Tools, NAT cloud** shows which device has which address. Turn on **Keep lab devices off my network** to allow the internet and block your own private networks.

## Your own network

Choose one of the server's network cards. The lab's port then sits on your network like any computer plugged into the same switch, and gets its address from your router.

:::caution
A DHCP server, a spanning-tree root or a routing protocol in the lab reaches your real network through this cloud. Check what the connected port sends.
:::

A cloud on a Wi-Fi card works too. The server translates addresses there, because an access point accepts only the card's own.

## On a cluster

The lab file names the connection by what it is for, not by the card's name. On another server, the lab uses the matching network there.
