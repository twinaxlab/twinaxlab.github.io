---
title: "Consoles in the browser"
description: "Open, arrange, record and share the text console of a device."
---

Double-click a running device, or right-click it and choose **Console**. The console opens at the side; each device gets its own tab.

- Show two consoles at once, or open one in its own window with the buttons above it.
- **Lab, Open all consoles** opens one tab for each running device.
- Colours and text size are under **Settings, Consoles**.

![Two router consoles beside the topology](../../../../assets/shots/consoles.png)

## The record

A console keeps everything the device has printed since it started, even while nobody was watching. Scroll up to read the boot messages, or open **Console record** for earlier boots. The server keeps the newest 4 MB of each boot and 16 MB for each device. You can turn recording off for a lab, or delete a record.

A small mark on a device means its console printed something you have not seen.

## Copy and paste

Select text and use the copy button, or the browser's own shortcuts. Long configurations can be pasted whole: the console sends them at the pace the device accepts.

## Keys that a browser takes

Some key combinations belong to the browser. A console in its own window passes on more of them, and [your own terminal program](/docs/consoles/own-programs/) passes on all.
