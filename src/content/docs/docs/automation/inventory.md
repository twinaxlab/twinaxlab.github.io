---
title: "Ansible inventory"
description: "Use the devices of a lab as an Ansible inventory."
---

**Tools, Automation, Inventory** lists the devices of a lab with their type, state and address. **Download for Ansible** writes them as an inventory file, grouped by type.

From a script:

```sh
curl -H "Authorization: Bearer $TOKEN" \
  "$TWINAX/api/plus/inventory?lab=/first-lab.yaml&format=ansible" -o hosts.ini
ansible-inventory -i hosts.ini --list
```

Ansible reaches the devices over the network, so give them management addresses it can route to: connect them to a [cloud](/docs/cables/outside/) on your own network.
