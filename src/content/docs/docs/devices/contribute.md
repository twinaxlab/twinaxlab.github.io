---
title: "Add your device in 15 minutes"
description: "Bring a device to twinax lab for everyone, with no code."
---

You need a running twinax lab, the image of the device, and a GitHub account. The image stays with you.

## 1. Make the type

Follow [Your own device type](/docs/devices/your-own-type/): start from the closest type, set memory, processors, ports and console, and choose **Create**. [Upload the image](/docs/images/upload/) under the name the type gives.

## 2. Try it

Put the device in an empty lab with a PC simulator cabled to its first port.

1. Start it. It reaches its login or prompt.
2. Give the first port an address and ping it from the PC.
3. Pull the cable. The ping stops. Plug it back, and the ping returns.
4. Save the configuration on the device, stop it, and start it again. The configuration is still there.

If the ports do not come up, change the network card. If the boot stops, give it more memory. Use the smallest values that work every time.

## 3. Send it

Under **Images, Device types** find your type and choose **Export**. You get one YAML file. What you changed on the device in step 2 is not in it: write it under `defaults`, `qemu_nic` for the network card and `ram` for the memory. Then pick one:

- **The form.** Open a [device report](https://github.com/twinaxlab/twinax-lab/issues/new?template=device_report.yml), tick what worked in step 2, and paste the file into it. We add the device and thank you by name in the release notes.
- **A pull request.** Put the file in `twinax/devices/`, named after the type, and run its test. It needs PyYAML (`python3-yaml` on Debian-based systems, `python3-pyyaml` on Red Hat-based ones):

```sh
python3 -m unittest discover -s twinax/tests/unit -p test_devdefs.py
```

Sign the commit with `git commit -s`. The [README in that folder](https://github.com/twinaxlab/twinax-lab/blob/main/twinax/devices/README.md) explains the lines of a definition, and how to make twinax lab load the device's startup config.

## What to leave out

Never send an image, a licence, a password or a link to any of them. Write the description in your own words.

## The device is already there

Then the [same form](https://github.com/twinaxlab/twinax-lab/issues/new?template=device_report.yml) takes the version you ran and whether it worked. The [Devices page](/devices/) shows it as reported by users.
