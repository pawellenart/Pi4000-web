---
title: Updating
description: Update Pi4000 without losing the files on your SD card.
---

## With the update file

This keeps your files and settings.

1. [Switch off properly](/guides/getting-started/#switch-off-properly) and put the SD card into your PC.
2. Download `Pi4000v…-update.7z` from the
   [latest release](https://github.com/simplemusic-repo/Pi4000/releases/latest) and unpack it. Windows 11 opens it
   directly, and on Windows 10 you can use [7-Zip](https://www.7-zip.org/).
3. Copy everything from its folder `PI4000-BOOT` onto the drive **PI4000-BOOT**, and replace the files there. This is the
   small drive of about 256 MB, not the drive PI4000.
4. Copy the folder `amiga` from its folder `PI4000` onto the drive **PI4000**, and replace the files there. It only holds the
   tools for the Amiga, such as `CPUSpeed` and `WaitNet`. Before v1.57, not every package had this folder.
5. Put the card back and start the Pi. The F11 menu shows the new version.

:::note
The update file works from v1.70 on. If yours is older, write the full image. Later versions may need a newer one, so look at the release notes
first.
:::

:::caution
Do not stay on a version before v1.69. It can [damage files on the card](/whats-new/#v169).
:::

## With the full image

:::danger
This erases the whole card, including your own files.
:::

1. Copy the folder `amiga` from the drive **PI4000** to your PC.
2. [Write the new image](/guides/getting-started/#1-write-the-card) and start the Pi once.
3. Copy your own files back.
