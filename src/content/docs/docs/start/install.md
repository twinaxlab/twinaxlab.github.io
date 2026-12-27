---
title: "Install"
description: "Install the server on a Debian-based, Ubuntu-based or Red Hat-based distribution."
---

To install everything on one Linux PC with a screen, the server, the machine software and the [desktop app](/docs/start/desktop-app/), run one file:

```sh
sh twinax-lab-all-in-one-*.run
```

For a server, download the two packages for your system from the [Download page](/download/) and put them in one folder on the server. The server needs both.

## Debian-based and Ubuntu-based

```sh
sudo apt install ./twinax-agent_*_all.deb ./twinax-master_*_all.deb
```

## Red Hat-based

Download `twinax-rpm-key.asc` too, from the same page. Import it once, then install:

```sh
sudo rpm --import twinax-rpm-key.asc
sudo dnf install ./twinax-agent-*.noarch.rpm ./twinax-master-*.noarch.rpm
```

On RHEL, Rocky Linux and AlmaLinux, turn on the EPEL repository first (`sudo dnf install epel-release` on the last two): [consoles over SSH](/docs/consoles/own-programs/) need a package from it.

## Other distributions

Install Python 3.10 to 3.14 (3.15 is not supported yet), `iproute2`, `openssl`, `git`, the OpenSSH client and `ping`, and for virtual machines and containers `qemu-system-x86`, `crun`, `rsync` and `zstd`. Then unpack both archives and install the machine software first:

```sh
tar xf twinax-agent-*.tar.gz && tar xf twinax-master-*.tar.gz
sudo sh twinax-agent-*/install.sh
sudo sh twinax-master-*/install.sh
```

## What the installer does

It creates three services, `twinax`, `twinax-agent` and `twinax-console`, and starts them. The last two belong to the `twinax-agent` package. If a firewall (ufw or firewalld) is running, it opens TCP 80 and 443 for the app, and the ports a [cluster](/docs/cluster/add-a-machine/) uses. [Network and firewall](/docs/admin/network/) lists the ports you open yourself, for device web pages and consoles in your own programs.

A fourth service, `twinax-agent-deps`, then installs what the devices need with your system's package manager: QEMU, crun, dnsmasq, rsync, tcpdump and kernel modules. It needs the package sources to answer. What it could not install is named under **Machines**, on the machine's own page, and it tries again every hour. To try at once:

```sh
sudo systemctl start twinax-agent-deps
```

On a machine whose network has not been set up yet, it asks for the host name, address, DNS and time servers. A machine with a working network keeps it.

Check that the services run:

```sh
systemctl is-active twinax twinax-agent twinax-console
```

Then [sign in for the first time](/docs/start/first-sign-in/).

## Remove it

```sh
sudo apt remove twinax-master twinax-agent     # Debian-based, Ubuntu-based
sudo dnf remove twinax-master twinax-agent     # Red Hat-based
sudo zypper remove twinax-master twinax-agent  # openSUSE
```

If you installed the desktop app, remove `twinax-desktop` in the same way. If you installed from the archives:

```sh
sudo sh /usr/share/twinax-master/uninstall.sh
sudo sh /usr/share/twinax-agent/uninstall.sh
```

Your data stays: labs, accounts, images and backups in `/var/lib/twinax`, the disks of the devices in `/var/lib/twinax-agent`, and the console records in `/var/lib/twinax-console`. Delete these three folders yourself if you want everything gone.
