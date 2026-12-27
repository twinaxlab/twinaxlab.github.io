---
title: "The API"
description: "Control labs from a script."
---

Everything a lab does is available over HTTP with JSON: reading a lab, starting and stopping devices, pulling cables, setting their quality, capturing, moving devices, taking save points.

## Get a token

**Tools, Automation, API tokens**: give it a name and choose **Create token**. Copy it at once, it is shown one time. A token has the rights of its owner.

Unless you are an administrator, a request must also name the lab it is about: add `?lab=/folder/name.yaml` to its address, as shown below.

## Call it

```sh
export TWINAX=http://192.168.1.10
export TOKEN=evp_...

curl -H "Authorization: Bearer $TOKEN" $TWINAX/api/twinax/v1/machines
```

A lab is addressed by its id. A lab you deploy or import gets a new one, not the id in the file it came from. `twinax deploy` prints it, and it is the `id` line of the [lab file](/docs/how-it-works/lab-file/) you export:

```sh
export LAB=8389f4fd-5044-466e-bccc-9cb9c2bfee39

curl -X POST -H "Authorization: Bearer $TOKEN" $TWINAX/api/twinax/v1/labs/$LAB/start

# the same from an account that is not an administrator
curl -X POST -H "Authorization: Bearer $TOKEN" "$TWINAX/api/twinax/v1/labs/$LAB/start?lab=/Campus/core.yaml"

curl -H "Authorization: Bearer $TOKEN" "$TWINAX/api/twinax/v1/labs/$LAB/wait?until=ready"
```

Starting, stopping and the other calls marked 202 in the [reference](/docs/automation/api-reference/) answer at once and work in the background. `wait` returns when every device is ready, when a start failed, or after 55 seconds:

- `ready` is `true`: go on. Devices listed in `not_known` run, but their type has no line that tells when it has booted; ask `GET /api/twinax/node/ready?node=<number>&lab=/folder/name.yaml` for those, which looks for the prompt on the console.
- `timed_out` is `true`: call it again.
- `ready` and `timed_out` are both `false`: a start failed. `waiting_on` names the device and the reason.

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
