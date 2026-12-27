---
title: "Checks"
description: "Test the state of a lab with pings, show commands and port tests."
---

Open **Lab, Workbook, Checks** and choose **Add a check**.

| Kind | It passes when |
|---|---|
| **Ping** | A device reaches an address, or does not reach it |
| **Command** | The answer of a show command holds a text, or does not |
| **Port** | A TCP port is open from a device, or closed |

**Must not reach** and **Must be closed** test a firewall policy as well as a route: write one check for the traffic that has to pass and one for the traffic that has to be blocked.

## Command checks

The text to look for is a word or a regular expression, where `^` and `$` are the ends of a line:

| Command | Text |
|---|---|
| `show ip ospf neighbor` | `FULL` |
| `show ip bgp summary` | `10\.0\.12\.2 .*:\d\d +\d+` |
| `show spanning-tree vlan 10` | `This bridge is the root` |

Checks only read. Commands have to begin with `show`, `ping`, `traceroute`, `display` or `get`; anything that could change a device is refused.

## Run them

**Run all** works through the list, one console at a time, and shows what each device answered. The last 20 runs are kept. A device that asks for a login needs its **Console login** filled in once, at the side.

Port checks run from a Linux host or container that has `nc`.
