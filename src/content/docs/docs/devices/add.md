---
title: "Add a device"
description: "Choose a type, place it and set how many ports and how much memory it gets."
---

Choose **Device** above the drawing. The list holds every type whose image is on the server, and the free types whose image the server can fetch. Search by name or kind. Click a tile to add the device, or drag it to its place. Any other type joins the list when you [upload its image](/docs/images/upload/).

| The tile shows | What to do |
|---|---|
| Its size, or nothing | The image is here. Add the device |
| **Needs its image** | Click it. The server fetches the free image, or tells you where its maker offers it |

## The types that need no vendor image

| Type | What it runs |
|---|---|
| FRR router | FRRouting 10 in a container, with OSPF and BGP on |
| Linux host | Debian 12 with cloud-init |
| PC simulator | Ping, trace, DHCP and simple TCP and UDP tests |
| Ethernet switch, hub, Frame Relay switch, ATM switch | [Built in](/docs/devices/switches/) |
| DNS server | dnsmasq |
| RADIUS server | FreeRADIUS |
| Syslog server | rsyslog, on UDP and TCP 514 |

## Signing in to the Linux host

The Debian image has no password. Say who may sign in before its first start: right-click the device, choose **Startup config**, and write in `user-data`:

```yaml
#cloud-config
hostname: host1
users:
  - name: lab
    lock_passwd: false
    plain_text_passwd: choose-your-own
    sudo: ALL=(ALL) NOPASSWD:ALL
    shell: /bin/bash
```

Inside Debian its ports are `ens3`, `ens4` and so on. The first one asks for an address by DHCP, and the first start takes about two minutes longer when no DHCP server answers. The others stay down until you configure them. To give ports fixed addresses, write in `meta-data`:

```yaml
instance-id: host1
local-hostname: host1
network-interfaces: |
  auto ens3
  iface ens3 inet static
    address 192.168.1.10
    netmask 255.255.255.0
    gateway 192.168.1.1
  auto ens4
  iface ens4 inet static
    address 10.0.0.1
    netmask 255.255.255.0
```

## Several at once

**Duplicate** on a device makes a copy with the same settings. Select several devices to start or stop them together from the right-click menu, or to delete them with the **Delete** key. **Lab, Wipe all** wipes the whole lab.
