---
title: "Update"
description: "Install a new version from the app, and go back if you need to."
---

Open **Settings, Updates**.

1. Choose **Look on GitHub**, or download the `.release` file and choose **Add a release file**.
2. Read what is new and choose **Install**.

The first update also needs the `.release` file of the version you run now, to go back to if the new one fails. The server gets it from GitHub by itself. **Without internet**, download both files from the [releases page](https://github.com/twinaxlab/twinax-lab/releases) and add both.

The service restarts and you sign in again. **Devices keep running.** The server checks the signature of the release and of every package before it installs anything. If the new version does not answer within two minutes, the previous one comes back by itself.

**Look on GitHub once a day** shows a new release on the Labs page. It installs nothing.

## The other machines

Machines of a cluster get the matching version from the server. **Keep this version** leaves one as it is.

## Go back

**Go back** beside the previous version returns to it. Your labs stay.

## With the package manager

You can install the packages of a new version by hand as well:

```sh
sudo apt install ./twinax-agent_*_all.deb ./twinax-master_*_all.deb      # Debian-based, Ubuntu-based
sudo dnf install ./twinax-agent-*.noarch.rpm ./twinax-master-*.noarch.rpm   # Red Hat-based
```

The other machines of a cluster are then updated once you add the `.release` file of that version under **Settings, Updates**.
