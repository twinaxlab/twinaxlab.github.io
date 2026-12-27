---
title: "API reference"
description: "Every call of version 1 of the API."
---

All addresses start with `/api/twinax`. Send the token in the header `Authorization: Bearer evp_...`, and a body as JSON. `{lab}` is the lab's id, `{id}` a device's number and `{link}` a cable's id, such as `l3-0`.

Calls marked 202 answer at once and do their work in the background. An error answers `{"status": "fail", "message": "..."}`, with the sentence in `message`.

Your server gives the same list with every field as OpenAPI: `GET /api/twinax/v1/openapi.json`.

## Labs

| Call | What it does |
|---|---|
| `GET /v1/labs/{lab}` | The whole lab: devices, ports, cables and machines, with their state |
| `POST /v1/labs/{lab}/start`, `/stop` | Start or stop all devices, or those listed in `nodes` (202) |
| `GET /v1/labs/{lab}/wait` | Answers when the lab is ready (`?until=ready`) or when all requested work is done (`?until=settled`). `?timeout=` up to 55 seconds |
| `GET /v1/labs/{lab}/settled` | Whether all requested work is done, and what is pending |

## Devices

| Call | What it does |
|---|---|
| `GET /v1/labs/{lab}/nodes/{id}` | One device |
| `POST /v1/labs/{lab}/nodes/{id}/start`, `/stop`, `/reload`, `/wipe` | One action on a device (202) |
| `POST /v1/labs/{lab}/nodes/{id}/freeze`, `/unfreeze` | Pause a running device with its memory, and let it continue (202) |
| `GET /v1/labs/{lab}/nodes/{id}/console` | The console record of one boot |
| `POST /v1/labs/{lab}/nodes/{id}/move` | Move a running device. Body: `machine`, optional `kind` (202) |
| `PUT /v1/labs/{lab}/nodes/{id}/machine` | Pin a device to a machine, or `"auto"`. Body: `machine` (202) |

## Startup files

| Call | What it does |
|---|---|
| `GET /v1/labs/{lab}/nodes/{id}/day0` | The startup files of a device, with their text |
| `PUT /v1/labs/{lab}/nodes/{id}/day0/{file}` | Your text for one file. Body: `text` |
| `DELETE /v1/labs/{lab}/nodes/{id}/day0/{file}` | Back to the text of the type |

## Snapshots and save points

| Call | What it does |
|---|---|
| `GET /v1/labs/{lab}/nodes/{id}/snapshots` | The snapshots of a device |
| `POST /v1/labs/{lab}/nodes/{id}/snapshots` | Take one. Body: `name` (202) |
| `POST /v1/labs/{lab}/nodes/{id}/snapshots/{name}/restore` | Restore one (202) |
| `DELETE /v1/labs/{lab}/nodes/{id}/snapshots/{name}` | Delete one |
| `GET /v1/labs/{lab}/savepoints` | The save points of a lab |
| `POST /v1/labs/{lab}/savepoints` | Take one. Body: optional `label` (202) |
| `POST /v1/labs/{lab}/savepoints/{point}/restore` | Restore one (202) |
| `DELETE /v1/labs/{lab}/savepoints/{point}` | Delete one |

## Cables

| Call | What it does |
|---|---|
| `GET /v1/labs/{lab}/links` | All cables |
| `GET /v1/labs/{lab}/links/{link}` | One cable |
| `POST /v1/labs/{lab}/links/{link}/stop`, `/start` | Drop the traffic while the ports stay up, and let it pass again |
| `POST /v1/labs/{lab}/links/{link}/disconnect`, `/connect` | Pull the cable, and plug it back. Body: optional `end`, `a` or `b` |
| `PUT /v1/labs/{lab}/links/{link}/conditioning` | Delay, jitter, loss, rate, duplicate, reorder and corrupt, for each direction |
| `GET /v1/labs/{lab}/links/{link}/counters` | Bytes, packets and drops for each end and direction |

## Captures

| Call | What it does |
|---|---|
| `POST /v1/labs/{lab}/links/{link}/capture` | Start a capture. Body: optional `end`, `seconds`, `packets`, `filter` |
| `GET /v1/labs/{lab}/links/{link}/capture` | Its state |
| `GET /v1/labs/{lab}/links/{link}/capture/file` | The capture as a pcap file |
| `DELETE /v1/labs/{lab}/links/{link}/capture` | Stop it. `?delete=1` deletes the file too |

## Server

| Call | What it does |
|---|---|
| `GET /v1/machines` | The machines that run devices |
| `GET /v1/palette` | The device types you can add |
| `GET /v1/types/{type}/image` | Whether the image of a type is here |
| `POST /v1/types/{type}/image` | Fetch the image of a type that offers it |
| `GET /v1/measurements` | Start time and memory measured for each type on your machines |
| `GET /v1/openapi.json` | The description of this API |
