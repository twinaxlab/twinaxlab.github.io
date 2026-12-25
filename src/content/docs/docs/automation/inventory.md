---
title: "Ansible inventory"
description: "Use the devices of a lab as an Ansible inventory."
---

**Tools, Automation, Inventory** lists the devices of a lab with their type, state and address. **Download for Ansible** writes them as an inventory file, grouped by type.

From a script:

```sh
curl -H "Authorization: Bearer $TOKEN" \
  "$TWINAX/api/twinax/inventory?lab=/first-lab.yaml&format=ansible" -o hosts.ini
ansible-inventory -i hosts.ini --list
```

Ansible reaches the devices over the network, so give them management addresses it can route to: connect them to a [cloud](/docs/cables/outside/) on your own network.

## A pyATS testbed

**Download for pyATS** writes the lab as a testbed file. Each device is reached on its console, so it needs no management address. The file holds the console logins you saved for the devices, so keep it private.

```sh
./twinax testbed first-lab -o testbed.yaml
```

Write the file while the lab runs: the console ports in it are those of the running devices.
