---
title: "Your first lab"
description: "Two routers and two PCs, from an empty drawing to a working ping, with free images only."
---

You will connect two FRRouting routers, put a PC behind each, and make the PCs reach each other. Nothing needs a vendor image.

## Create the lab

On the **Labs** page choose **New lab**, call it `first-lab` and choose **Create and open**.

## Add the devices

1. Choose **Device** in the row above the drawing. The list of devices opens.
2. Find **FRR router**. The first time, its tile says **Needs its image**: click it, choose **Pull it**, and the server downloads the image.
3. Place two routers next to each other and rename them `R1` and `R2`: right-click a device, then **Rename**.
4. Add two PCs, **PC simulator**, and place one under each router. Call them `PC1` and `PC2`.

## Cable them

Choose **Cable**, click one device, then the other, and pick a port at each end:

| From | To |
|---|---|
| R1 eth0 | R2 eth0 |
| R1 eth1 | PC1 eth0 |
| R2 eth1 | PC2 eth0 |

![Two routers and two PCs, cabled, with the device list at the side](../../../../assets/docs/first-lab-drawn.png)

## Start

Choose **Start all**. A device gets a green light when it runs. Double-click one to open its console beside the drawing.

## Configure the routers

The console opens in the router's own command line. On R1, type:

```text
configure terminal
interface eth0
 ip address 10.0.12.1/30
interface eth1
 ip address 192.168.1.1/24
exit
ip route 192.168.2.0/24 10.0.12.2
end
write memory
```

On R2:

```text
configure terminal
interface eth0
 ip address 10.0.12.2/30
interface eth1
 ip address 192.168.2.1/24
exit
ip route 192.168.1.0/24 10.0.12.1
end
write memory
```

## Address the PCs and ping

On PC1:

```text
ip 192.168.1.10/24 192.168.1.1
save
```

On PC2:

```text
ip 192.168.2.10/24 192.168.2.1
save
```

Back on PC1:

```text
ping 192.168.2.10
```

Replies mean the lab works. If there are none, run `show ip route` on both routers and look for the network of the other PC.

![The console of PC1 with five replies from PC2](../../../../assets/docs/first-lab-ping.png)

## Look at the packets

Right-click the cable between R1 and R2 and choose **Start capture**, then ping again. Open **Captures** at the side and choose **View** to read the packets.

![The captured pings between R1 and R2](../../../../assets/docs/first-lab-packets.png)

## What next

- Take a [save point](/docs/labs/save-points/) to come back to this state.
- Make the link slow and lossy with [cable quality](/docs/cables/quality/).
- Import a [ready lab](/labs/), with tasks and checks.
- Add [your own images](/docs/images/upload/).
