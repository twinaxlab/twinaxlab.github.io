---
title: "Serial cables"
description: "Connect serial ports of IOL and Dynamips routers for HDLC, PPP and Frame Relay."
---

IOL routers have serial ports when they have a serial group, and Dynamips routers when a slot holds a serial module. Set this in the device's details, then draw the cable between two serial ports. The app offers only ports that fit together.

Routers join their serial cables when they start. A serial cable drawn or deleted while they run counts from their next start: stop both routers, then start them. The cable list says **From the next start** until then.

The first end is not special: neither side has to provide the clock, and `clock rate` is accepted without effect.

```text
interface Serial1/0
 encapsulation ppp
 ip address 10.0.0.1 255.255.255.252
 no shutdown
```

## Frame Relay

Add a **Frame Relay switch**, cable the routers to its ports, and define the circuits at the side: a port and DLCI on one side, a port and DLCI on the other. The **ATM switch** works the same way with virtual circuits.

A serial cable can be deleted. Capture, quality and pulling work on Ethernet cables only. To simulate a failure, shut the interface down.
