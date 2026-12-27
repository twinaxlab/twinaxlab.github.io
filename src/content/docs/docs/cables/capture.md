---
title: "Capture packets"
description: "Record the traffic of a cable and read it in the browser or in Wireshark."
---

Right-click a cable and choose **Start capture**. A mark on the cable shows that it is being recorded. The device on the other end notices nothing.

## Read it in the browser

Open **Captures** at the side and choose **View**. You get the packet list, the decoded fields of the selected packet and its bytes. **Follow** keeps the list moving while the capture runs. Type a display filter as you would in Wireshark:

```text
ospf
ip.addr == 10.0.12.1 && tcp.port == 179
bgp.type == 2
```

![The packet viewer with an OSPF packet decoded](../../../../assets/shots/capture.png)

The viewer uses `tshark` on the server. If it is missing, install `tshark` on Debian-based and Ubuntu-based systems, or `wireshark-cli` on Red Hat-based ones.

## Record only what you need

**Capture with a filter** takes a capture filter, such as `icmp` or `tcp port 443`, and a time after which it stops, an hour at most.

## In Wireshark

**Live view (Wireshark)** opens Wireshark on your computer and streams the packets into it. It ends after an hour. It needs the [helper](/docs/consoles/own-programs/). **Download** saves any capture as a `.pcap` file.

## Disk space

Captures stay on the server until you delete them. The app warns when the disk is nearly full.
