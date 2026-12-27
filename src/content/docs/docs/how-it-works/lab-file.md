---
title: "The lab file"
description: "The YAML file that holds a lab, for reading, version control and writing by hand."
---

A lab is one YAML file. Export it, keep it in Git, compare two versions, or write one yourself and [deploy](/docs/automation/command-line/) it.

```yaml
version: 1
id: "8389f4fd-5044-466e-bccc-9cb9c2bfee39"
name: two-pcs
meta:
  author: Ana
  description: Two PCs on one cable
topology:
  nodes:
    - id: 1
      name: PC1
      type: vpcs
      template: vpcs
      left: 220
      top: 300
      interfaces:
        - {id: 0, name: eth0, type: ethernet}
    - id: 2
      name: PC2
      type: vpcs
      template: vpcs
      left: 420
      top: 300
      interfaces:
        - {id: 0, name: eth0, type: ethernet}
  links:
    - endpoints: ["PC1:eth0", "PC2:eth0"]
      id: 1
      type: bridge
      visibility: 0
```

## Its parts

| Key | Holds |
|---|---|
| `version` | The version of the format, `1` |
| `id` | The lab's own identity. It stays the same when you rename the lab. A lab made from the file gets an id of its own |
| `name`, `meta` | Name, author, description and other details |
| `topology.nodes` | Devices with type, image, memory, position and ports |
| `topology.links` | Cables between two ports |
| `topology.networks` | Switches with several ports, and clouds |
| `objects` | Notes, shapes, pictures and startup configs |
| `extra` | Anything an imported file had that has no place above |
| `beside` | In an exported file: cable styles and quality, the workbook, checks and experiments |

## Write one by hand

- Device names have to be unique if a cable uses them.
- Each cable needs an `id` that no other cable or network has.
- Quote text that looks like a number with leading zeros: `"007"`.
- Indent with spaces. Anchors, aliases and folded blocks (`>`) are not supported; the error names the line.

The complete description of the format is in the source, `twinax/labyaml/SCHEMA.md`.
