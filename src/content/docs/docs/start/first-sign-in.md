---
title: "First sign-in"
description: "Open the app, change the default password and create accounts."
---

1. Open `http://` and the address of your server in the browser. If you do not know the address, run `ip -4 addr` on the server.
2. Sign in as `admin` with the password `twinax`. The sign-in page shows both until you change the password.
3. Choose your own password. The app asks for it before anything else opens.

If you forget the administrator password, run this as root on the server. It asks for a new one:

```sh
python3 /opt/twinax/accounts.py admin admin
```

The last word is the account's name.

You are on the **Labs** page. The column on the left leads to the other places:

| Place | What you do there |
|---|---|
| **Labs** | Open, create, import and organise labs |
| **Examples** | Fetch labs shared by other authors |
| **Images** | Add device images and make your own device types |
| **Machines** | See the machines that run devices, add one, enter IOL keys |
| **People** | Create accounts and set their role and limits |
| **Settings** | Appearance, consoles, NAT cloud, backups, updates, logs |

Machines, People and parts of Settings are for administrators.

If several people will use the server, [create an account for each](/docs/admin/people/). Then [build your first lab](/docs/start/first-lab/).
