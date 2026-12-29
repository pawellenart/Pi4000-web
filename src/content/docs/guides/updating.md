---
title: Updating
description: Update Pi4000 without losing the files on your SD card.
---

## From the menu

If your F11 menu shows v1.94 or newer, Pi4000 can update itself. This keeps your files and settings.

1. Connect the Pi to your [WLAN](/guides/network/).
2. Choose **F11 → System → Pi4000 update** and press **Enter**. If there is a newer version, you see what is new. Scroll with the up and down keys. Text in red
   means that you have to make your settings again, or that this version needs the [full image](#with-the-full-image).
3. Save your work on the Amiga, then choose **Install**. A bar shows how far it is, and everything else is locked.
4. When it asks **Restart?**, choose **Yes**.

:::caution
Do not switch the Pi off, and leave the card in until it is done. If the power does fail, the next start should finish the update. This was
tested on a PC only.
:::

:::note[Tested on a Pi 400]
The project tested an update over WLAN on a Pi 400. Not tested on other models yet.
:::

Pi4000 only looks for a new version when you open this window.

**The new version does not start?** Put the card into your PC and open the drive **PI4000-BOOT**. Copy everything from its folder `previous`, except
`files.txt`, over the files next to that folder. This brings back the version before. If v1.94 starts, but you want to go back, you can also
use **F11 → System → Version before**.

## With the update file

This also keeps your files and settings. You need it if your version is older than v1.94, or if the Pi has no WLAN.

1. [Switch off properly](/guides/getting-started/#switch-off-properly) and put the SD card into your PC.
2. Download `Pi4000v…-update.zip` from the
   [latest release](https://github.com/simplemusic-repo/Pi4000/releases/latest) and unpack it.
3. Copy everything from its folder `PI4000-BOOT` onto the drive **PI4000-BOOT**, and replace the files there. This is the
   small drive of about 256 MB, not the drive PI4000.
4. Copy the folder `amiga` from its folder `PI4000` onto the drive **PI4000**, and replace the files there. It only holds the
   tools for the Amiga, such as `CPUSpeed` and `WaitNet`. Before v1.57, not every package had this folder.
5. Put the card back and start the Pi. The F11 menu shows the new version.

:::note
The update file works from v1.70 on. If yours is older, write the full image. Later versions may need a newer one, so look at the release notes
first. A [Pi 5](/hardware/pi-5/) needs the full image the first time.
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
