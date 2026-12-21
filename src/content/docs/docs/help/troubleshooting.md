---
title: "Troubleshooting"
description: "Find what is wrong when the app, a device or a connection does not work."
---

Start with the message. The status line at the bottom of a lab says why a device did not start, and **Activity** at the side lists what happened.

## The app does not open

```sh
systemctl status twinax
sudo ss -tlnp | grep -E ':80 |:443 '
journalctl -u twinax -n 50
```

- **Another program has port 80.** `ss` shows its name. Stop Apache or nginx on that server and restart `twinax`.
- **It opens on the server and nowhere else.** A firewall is in between. [Ports](/docs/admin/network/#ports)
- **It says that the browser is not supported.** Use a Chromium-based one, such as Chrome or Edge.

## A device does not start

See [Start problems](/docs/help/start-problems/).

## The console stays empty

1. Press Enter. Many devices wait for it.
2. Wait. Large images take several minutes to reach their prompt; the light on the device changes when it is ready.
3. Check the console kind in its properties. Windows and graphical installers need a screen.

## Two devices do not reach each other

1. Are both running, and is the port up inside the device? Router ports are often shut down at first.
2. Capture on the cable. If you see ARP requests and no answer, the other side has the wrong address or VLAN. If you see nothing, the sending device does not use that port.
3. Look for a quality badge or a stopped cable on the drawing.

## A device does not reach the internet

1. Is it connected to the NAT cloud, and did it get an address by DHCP?
2. Does it have a default route and a DNS server?
3. Is the NAT cloud on? Look under **Tools, NAT cloud**.

## An image is not in the list

The folder's name has to start with the name of its type. [How images are named](/docs/images/names/)

## Still stuck

Search the [questions other people asked](/community/), or [report it](/docs/help/bug-report/).
