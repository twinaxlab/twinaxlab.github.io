---
title: "Experiments"
description: "Measure a network before and during a fault, and compare the numbers."
---

An experiment runs the same measurements twice: once on the healthy lab and once with a fault you choose. Then it removes the fault.

Open **Lab, Workbook, Experiments** and choose **New experiment**.

## The fault

| Fault | What it does |
|---|---|
| **Cable quality** | Puts a profile, such as Lossy WAN, on the cables you pick |
| **Stop traffic** | Drops everything on a cable while its ports stay up |
| **Stop a device** | Switches a device off |
| **No fault** | Two runs under the same conditions, to see how much results vary |

## The measurements

- **Ping**: latency, jitter and loss from one device to an address.
- **Throughput**: between two Linux devices that have `iperf3`.
- **The lab's checks**: how many pass.

## Read the result

Choose **Run**. The table shows each measurement **Before**, with the fault, and the **Change**. **Export as CSV** or **JSON** to put the numbers in a report. The ten newest results of each experiment are kept.

## An example

Two sites with a main and a backup link. Measure a ping between the sites with 200 packets, and use **Stop traffic** on the main link as the fault. The loss you read is the time your routing protocol needed to move to the backup. Lower its timers and run it again.
