---
title: "Run a class"
description: "One server for a course: an account and a lab for each student, exercises that check themselves, and an exam with a timer."
---

Students need a browser and an account. The devices run on your server, so it does not matter what computer they bring.

## Before the course

1. **Size the server.** Multiply the memory of the lab's devices by the number of students who work at the same time. [Requirements](/docs/start/requirements/#memory-and-disk) If one machine is not enough, [add another](/docs/cluster/add-a-machine/).
2. **Build the lab** and write its [workbook](/docs/practice/workbook/): one task per step, with a check where the result can be tested. You can start from a [ready lab](/labs/).
3. **Create an account per student** under **People**, with **Own folder only**. Give the role by what they do:

| The students | Role |
|---|---|
| Configure devices in a lab you drew | **User** |
| Add devices and cables themselves | **Editor** |

4. **Choose who can use the original.** In **Lab, Lab details**, give everyone else **No access** or **Look**, so that nobody works in it by mistake. [Who can use a lab](/docs/labs/share/#choose-who-can-use-a-lab)
5. **Put a copy of the lab in each folder.** Choose **Clone** on the lab, then **Move to folder** on the copy.
6. **Set limits**: a memory limit for each account, so that one student cannot take everything, and an end date after the course. Select all the students to set the end date once.

All the copies can run at the same time.

## During a lesson

- **Demonstrate** in a lab in the folder **Shared**. Everyone who opens it is in the same running copy and sees what you do.
- **Help one student**: give your account access to theirs with **Works with**, open their lab, and you are in it with them.
- **Show a console**: [share it](/docs/labs/share/#show-a-console) with a person, read-only or with the keyboard.
- **Have the labs running at nine**: a [schedule](/docs/practice/groups-and-timer/#schedule) starts a lab before the lesson and stops it in the evening.

Students choose **Check my work** in the workbook as often as they like. Each task answers pass or fail.

## An exam

1. Give each student a copy with the tasks and checks of the exam, and [lock the lab](/docs/labs/editor/#lock-a-lab) if the drawing must stay as it is.
2. Set a [timer](/docs/practice/groups-and-timer/#timer) in each student's lab. The student sees the remaining time in the workbook and cannot change it. At zero the devices stop.
3. Read the result in each lab, also after its devices have stopped: **Activity** keeps the score of each **Check my work**. It also lists who did what and when, for 90 days.

## Start again for the next group

Save the starting configuration as a [config set](/docs/devices/config-sets/) once. After the lesson, **Lab, Reset lab** wipes the devices, applies that set and starts them again. The set travels with the lab: a copy, an exported lab file and the lab imported from it all keep it.
