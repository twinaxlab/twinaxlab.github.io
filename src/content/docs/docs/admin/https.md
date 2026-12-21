---
title: "HTTPS"
description: "Use an encrypted connection, and your own certificate."
---

The server answers on `http://` and on `https://`. The certificate it makes at installation is its own, so the browser warns once.

## Your own certificate

Replace the two files, then restart the service. The certificate file holds the full chain.

```sh
sudo cp fullchain.pem /var/lib/twinax/data/web-tls/cert.pem
sudo cp privkey.pem /var/lib/twinax/data/web-tls/key.pem
sudo chmod 600 /var/lib/twinax/data/web-tls/key.pem
sudo systemctl restart twinax
```

Devices keep running. If the two files do not belong together, the server makes a certificate of its own again and says so in its log.

## What needs HTTPS

Browsers allow a page to read the clipboard only over HTTPS. Over HTTP, paste into a console with Ctrl+V.
