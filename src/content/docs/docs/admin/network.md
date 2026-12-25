---
title: "Network and firewall"
description: "The ports twinax lab uses, the proxy, and the time and name settings of the server."
---

## Ports

| Port | For | Open it to |
|---|---|---|
| TCP 80, 443 | The app | The people who use it |
| TCP 2222 | [Consoles over SSH](/docs/consoles/own-programs/#over-ssh) | The same people, if they use it |
| TCP 32768 and up | Consoles in your own programs | The same people, if they use them |
| TCP 8491 | Machines of the cluster | The machines |
| UDP 4789, 4790 | Cables between machines | The machines |
| TCP 49200 to 49299 | Moving devices | The machines |

Working in the browser needs only 80 or 443.

The packages open the app's and the cluster's ports in ufw or firewalld when one of them is running. TCP 2222 and the console ports you open yourself.

## Proxy

If the server reaches the internet through a proxy, enter it under **Settings, System, Outbound proxy**. Image downloads, updates and the server's package manager use it. List addresses that are reached directly beside it.

## Who can reach the server

twinax lab is made for people you trust, on a network you trust. For access from outside, use a VPN. [Security](/security/)
