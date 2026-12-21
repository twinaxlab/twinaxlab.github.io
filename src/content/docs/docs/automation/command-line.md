---
title: "The command line"
description: "Deploy, check and reset labs from a terminal or a pipeline."
---

The client is one Python file with nothing to install. Download it from **Tools, Automation, Command line**, on any computer with Python 3.

```sh
chmod +x twinax
export TWINAX_URL=http://192.168.1.10
export TWINAX_TOKEN=evp_...
./twinax status
```

| Command | What it does |
|---|---|
| `deploy lab.yaml` | Creates a lab from a file. `--start` starts it, `--wait 300` waits until every device answers, `--replace` overwrites one of the same name |
| `export mylab -o lab.yaml` | Writes a lab to a file |
| `ready mylab --wait 120` | Waits until every device answers |
| `check mylab checks.json` | Runs commands on devices and compares the answers |
| `reset mylab --config-set start --start` | Wipes the lab, applies a config set and starts it |
| `configs save mylab before` | Saves, restores or commits configurations |
| `destroy mylab` | Stops and deletes a lab |
| `status` | The server and what runs on it |

It exits with 0 on success, 1 on a failure and 2 on a mistake in the command.

## A test in a pipeline

```json
{
  "checks": [
    {"name": "OSPF is up", "node": "R1", "command": "show ip ospf neighbor", "expect": "Full"},
    {"name": "R3 is known", "node": "R1", "command": "show ip route", "expect": "10\\.0\\.3\\.0/24"}
  ]
}
```

```sh
./twinax deploy site.yaml --name ci --replace --start --wait 600
./twinax check ci checks.json
./twinax destroy ci
```

`check` fails the job when one line fails. Checks can be YAML too, on a computer that has PyYAML.
