---
title: "The desktop app"
description: "twinax lab in its own window on Windows and Linux."
---

The desktop app shows the same labs as the browser, in its own window. It also opens your own programs: PuTTY or another terminal for a console, a VNC viewer for a screen, Wireshark for a live capture.

Labs run on a server, not in the app. The server can be another computer, a [virtual machine](/docs/start/virtual-machine/) on this one, or this computer itself if it runs Linux.

## Install it on Windows

Download `twinax-lab-setup` from the [Download page](/download/) and open it. It installs for your account and needs no administrator.

Windows may say that the publisher is unknown. Choose **More info**, then **Run anyway**.

## Install it on Linux

| File | Installs |
|---|---|
| `twinax-lab-desktop` | The app |
| `twinax-lab-desktop-member` | The app and the machine software, to [lend this computer to a server](/docs/cluster/add-a-machine/) |
| `twinax-lab-all-in-one` | The app, the server and the machine software |

Each file works on Debian-based, Ubuntu-based and Red Hat-based systems, and on openSUSE. Run it in a terminal, in the folder of the download:

```sh
sh twinax-lab-all-in-one-*.run
```

## Connect

Type the address of your server, such as `192.168.1.10`, and sign in with your account there. The app remembers the servers you used. The all-in-one file opens on its own server.

## Update

The app looks for a new version when it starts and once a day, and asks before it installs one. It checks the signature first. The server is [updated on its own](/docs/admin/update/).
