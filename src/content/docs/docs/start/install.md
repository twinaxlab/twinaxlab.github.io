---
title: "Install"
description: "Install the server on Debian, Ubuntu, Fedora or another Linux distribution."
---

Download the two packages for your system from the [Download page](/download/) and put them in one folder on the server. The server needs both.

## Debian and Ubuntu

```sh
sudo apt install ./twinax-agent_*_all.deb ./twinax-master_*_all.deb
```

## Fedora

Import the key once, then install:

```sh
sudo rpm --import twinax-rpm-key.asc
sudo dnf install ./twinax-agent-*.noarch.rpm ./twinax-master-*.noarch.rpm
```

## Other distributions

Install Python 3.10 to 3.14 (3.15 is not supported yet), `iproute2`, `openssl`, `git` and `ping`, and for virtual machines and containers `qemu-system-x86`, `crun`, `rsync` and `zstd`. Then unpack both archives and install the machine software first:

```sh
tar xf twinax-agent-*.tar.gz && tar xf twinax-master-*.tar.gz
sudo sh twinax-agent-*/install.sh
sudo sh twinax-master-*/install.sh
```

## What the installer does

It creates three services, `twinax`, `twinax-agent` and `twinax-console`, and starts them. The last two belong to the `twinax-agent` package. If a firewall (ufw or firewalld) is running, it opens TCP 80 and 443 for the app, and the ports a [cluster](/docs/cluster/add-a-machine/) uses.

On a machine whose network has not been set up yet, it asks for the host name, address, DNS and time servers. A machine with a working network keeps it.

Check that the services run:

```sh
systemctl is-active twinax twinax-agent twinax-console
```

Then [sign in for the first time](/docs/start/first-sign-in/).

## Remove it

```sh
sudo apt remove twinax-master twinax-agent     # Debian, Ubuntu
sudo dnf remove twinax-master twinax-agent     # Fedora
```

Your labs, accounts and backups stay in `/var/lib/twinax`. Delete that folder yourself if you want them gone.
