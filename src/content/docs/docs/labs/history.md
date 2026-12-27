---
title: "Lab history and Git"
description: "See what changed in a lab, bring back older configs, and keep a copy on a Git server."
---

**Lab, History** lists the versions of a lab. Each one has the lab file and the saved device configs.

## Save a version

Write what changed and choose **Save a version**. Turn on **Read the running configs first** to collect the running configuration of each device; this takes about a minute per device.

**Restore the configs of this version** puts the startup configs of an older version back in the lab.

## A copy on a Git server

Under **Copy on a Git server**:

- **GitHub**, for administrators: choose **Connect GitHub**, enter the code it shows on github.com, then **Create private repository**. The server needs GitHub's own program for this, the package `gh`.
- **Another server**: enter an address such as `git@server:you/labs.git`, choose **Save address**, and add the key the app shows to that server, with the right to write.

**Send a version each time the lab is saved** keeps the copy up to date by itself.
