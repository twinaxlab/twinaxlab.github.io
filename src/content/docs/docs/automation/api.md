---
title: "The API"
description: "Control labs from a script."
---

Everything a lab does is available over HTTP with JSON: reading a lab, starting and stopping devices, pulling cables, setting their quality, capturing, moving devices, taking save points.

## Get a token

**Tools, Automation, API tokens**: give it a name and choose **Create token**. Copy it at once, it is shown one time. A token has the rights of its owner.

## Call it

```sh
export TWINAX=http://192.168.1.10
export TOKEN=evp_...

curl -H "Authorization: Bearer $TOKEN" $TWINAX/api/twinax/v1/machines
```

A lab is addressed by its id, the `id` line at the top of its [lab file](/docs/how-it-works/lab-file/):

```sh
LAB=8389f4fd-5044-466e-bccc-9cb9c2bfee39

curl -X POST -H "Authorization: Bearer $TOKEN" $TWINAX/api/twinax/v1/labs/$LAB/start
curl -H "Authorization: Bearer $TOKEN" "$TWINAX/api/twinax/v1/labs/$LAB/wait?until=ready"
```

Requests that change something answer `202` at once and work in the background. `wait` returns when every device is ready, or after 55 seconds; call it again until it is.

## Pull a cable from Python

```python
import json, os, urllib.request

def call(method, path, body=None):
    r = urllib.request.Request(os.environ["TWINAX"] + "/api/twinax/v1" + path, method=method,
                               data=json.dumps(body).encode() if body is not None else None,
                               headers={"Authorization": "Bearer " + os.environ["TOKEN"],
                                        "Content-Type": "application/json"})
    return json.load(urllib.request.urlopen(r))

lab = "/labs/" + os.environ["LAB"]
print(call("GET", lab + "/links"))
call("POST", lab + "/links/l1-0/disconnect", {})
```

[Every call](/docs/automation/api-reference/). The server describes itself as OpenAPI at `/api/twinax/v1/openapi.json`, for your client generator.
