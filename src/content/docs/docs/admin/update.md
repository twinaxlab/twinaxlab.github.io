---
title: "Update"
description: "Install a new version from the app, and go back if you need to."
---

Open **Settings, Updates**.

1. Choose **Look on GitHub**, or download the `.release` file and choose **Add a release file**.
2. Read what is new and choose **Install**.

The service restarts and you sign in again. **Devices keep running.** The server checks the signature of the release and of every package before it installs anything. If the new version does not answer within two minutes, the previous one comes back by itself.

**Look on GitHub once a day** shows a new release on the Labs page. It installs nothing.

## The other machines

Machines of a cluster get the matching version from the server. **Keep this version** leaves one as it is.

## Go back

**Go back** beside the previous version returns to it. Your labs stay.

## With the package manager

You can install the packages of a new version by hand as well:

```sh
sudo apt install ./twinax-agent_*_all.deb ./twinax-master_*_all.deb      # Debian, Ubuntu
sudo dnf install ./twinax-agent-*.noarch.rpm ./twinax-master-*.noarch.rpm   # Fedora
```
