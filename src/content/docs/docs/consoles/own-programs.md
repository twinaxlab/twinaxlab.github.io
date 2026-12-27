---
title: "Use your own programs"
description: "Open consoles in PuTTY or SecureCRT, screens in a VNC viewer and captures in Wireshark."
---

Under **Settings, Consoles**, choose **In my own terminal app**. Double-clicking a device then opens it in the program on your computer.

## The helper

The [desktop app](/docs/start/desktop-app/) opens your programs by itself and needs no helper.

Browsers open `telnet://` and `vnc://` links only when a program has registered for them. The helper does that:

1. In **Settings, Consoles, Helper for this computer** download the pack for Windows or Linux.
2. Unpack it and run the installer. It works for your user only and needs no administrator rights.

| Link | Opens |
|---|---|
| Text console | PuTTY, KiTTY, SecureCRT or the system's telnet |
| VNC screen | TigerVNC, RealVNC, UltraVNC, Remmina |
| SPICE screen | virt-viewer |
| Remote desktop | Remote Desktop Connection, Remmina, FreeRDP |
| Live capture | Wireshark |

The pack has an uninstaller.

## Over SSH

Every running console is also reachable over SSH, with your twinax lab name and password:

```sh
ssh -p 2222 ana@192.168.1.10
```

| Type | To |
|---|---|
| `list` | See the running labs you may use, and their devices |
| `open first-lab/R1` | Open a console. It starts with what the device printed since boot |
| **Ctrl+]** | Leave the console and come back |
| `exit` | Sign out |

It works from any SSH program, without the helper. The server needs the package `python3-asyncssh`, which the packages recommend, so it is normally there. If a firewall runs on the server, open [TCP 2222](/docs/admin/network/#ports).

## Connect by hand

Pick a device and open **Connection details** at the side. It shows the address and port of the console:

```sh
telnet 192.168.1.10 32769
```

The port is open while the device runs. Telnet is not encrypted; use it on a network you trust.
