---
title: "Device web pages"
description: "Open the web interface of a firewall or a controller, and browse from inside the lab."
---

## A device's own page

Right-click a running device and choose **Open web page**. The server listens for the address the device uses, then opens its page in a new tab of your browser. The device's configuration is not changed: its web interface has to be on, as on the real one.

If the address was not found, open **Tools, Web access**, choose the device and **Set address**. **Find its page** asks the device for an address on its first free port.

It works the same for a device on another machine of the [cluster](/docs/cluster/add-a-machine/).

For an `https` page your browser warns about the certificate: it is the one your twinax lab server made for these pages. Accept it and go on.

If the page does not open, a firewall on the server may be closing its port: open TCP 42768 and up, and TCP 41999 for the lab browser. See [Network and firewall](/docs/admin/network/).

## A browser inside the lab

**Tools, Web access, Browser** starts a browser that is connected to a cable or switch of your lab, like a PC with a web browser. Choose where it is plugged in and open any page the lab can reach. It starts clean each time. Its page is `https` too, with the same certificate warning.
