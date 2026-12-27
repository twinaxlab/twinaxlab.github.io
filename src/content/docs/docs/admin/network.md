---
title: "Network and firewall"
description: "The ports twinax lab uses and the proxy."
---

## Ports

| Port | For | Open it to |
|---|---|---|
| TCP 80, 443 | The app | The people who use it |
| TCP 2222 | [Consoles over SSH](/docs/consoles/own-programs/#over-ssh) | The same people, if they use it |
| TCP 32768 and up | Consoles in your own programs | The same people, if they use them |
| TCP 41999, and 42768 and up | [Device web pages and the lab browser](/docs/consoles/web-pages/) | The same people, if they use them |
| TCP 8491 | Machines of the cluster | The machines |
| UDP 4789, 4790 | Cables between machines | The machines |
| TCP 49200 to 49299 | Moving devices | The machines |

The app needs only 80 or 443. Device web pages and the lab browser open on ports of their own.

The packages open the app's and the cluster's ports in ufw or firewalld when one of them is running. The other ports for people (TCP 2222, 32768 and up, 41999) you open yourself.

## Machines in different networks

The machines of a cluster can be in different networks. Every machine needs an address that all the others can reach, because cables run directly between them.

| Where the machines are | What to do |
|---|---|
| The same network | Add each machine by its address. Give a virtual machine a bridged network card. |
| Networks joined by a router | The same. The router and firewalls must let the ports above through between all the machines. |
| Different places, over the internet | Put all the machines in one VPN of your choice and add each by its VPN address. Install the VPN inside a virtual machine, not on its host. The virtual machine can then stay on NAT. |

twinax lab says which machine cannot reach which. Cables between two places have the delay of the connection between them, so keep closely linked devices on the same machine.

## Proxy

If the server reaches the internet through a proxy, enter it under **Settings, System, Outbound proxy**. Image downloads, updates and the server's package manager use it. List beside it the addresses that are reached directly: names, endings such as `.example.com`, or single IP addresses. Ranges such as `10.0.0.0/8` are not accepted.

## Who can reach the server

twinax lab is made for people you trust, on a network you trust. For access from outside, use a VPN. [Security](/security/)
