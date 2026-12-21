---
title: "Logs and server status"
description: "Read the logs of every machine, and see what uses the processor and memory."
---

## Logs

**Settings, Logs** shows the logs of the server and of each machine. Choose the machine and the log, or search. The view follows new lines as they come.

In a terminal:

```sh
journalctl -u twinax -f          # the server
journalctl -u nest-agent -f      # the devices on this machine
journalctl -u nest-console -f    # the consoles
```

## Server status

**Tools, Server status** shows processor, memory and disk of each machine, and every running device with its lab, its owner and what it uses. You can stop a device from there, and export the table as CSV.

## History of a lab

**Activity**, at the side of a lab, lists who started, stopped or changed what. It goes back 90 days.
