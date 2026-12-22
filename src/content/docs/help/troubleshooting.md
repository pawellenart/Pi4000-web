---
title: Troubleshooting
description: Fixes for common Pi4000 problems, and how to make a log.
---

## Starting and picture

| What you see | What to do |
| --- | --- |
| Black screen, or only the Pi's rainbow picture | On a Pi 4, 400 or 500, try the other HDMI socket first. If that does not help, see [below](#the-screen-stays-black) |
| Scrolling stutters | Set the HDMI output to [720p or 1080p](/guides/picture-sound-controllers/#smooth-scrolling) |
| Settings are gone after a restart | Choose **F11 → Save** after changing them |
| No drive PI4000 on the PC | It appears after the first start in the Pi. Windows may also need a drive letter, which you set in Disk Management |

### The screen stays black

Put the card into your PC, open `config.txt` on the drive **PI4000-BOOT**, and set these lines:

```ini
pi4000_hdmi=auto
hdmi_group=0
```

Pi4000 then uses the monitor's own default.

## Kickstart and disks

| What you see | What to do |
| --- | --- |
| AROS starts, though my ROM is on the card | Choose it in **F11 → System → Kickstart**, then **Save** |
| My ROM is not in the menu | Check its [size](/guides/kickstart/#which-file), and that it is directly in `amiga/rom` |
| ROM.KEY MISSING | Copy `rom.key` from [Amiga Forever](/guides/kickstart/#roms-from-amiga-forever) into `amiga/rom` |
| "Insert disk" picture | Correct without a disk. Insert a floppy with F12, or choose a hard disk for DH0 |
| My hard disk does not start | It must be DH0, and saved. Images go into `amiga/hdf`, folders into `amiga/hdd`. Try the matching Kickstart |
| DH0 is shown but cannot be read | It is empty. [Format it](/guides/disks-and-workbench/#install-workbench-31) |
| After many Amiga resets, no floppy can be inserted | Restart the Pi, and [update](/guides/updating/) to v1.53 or newer |
| AmigaVision stops with "No disk present in device DH0" | [Update](/guides/updating/) to v1.51 or newer |
| A floppy is missing or does not load | Shorten its name to 63 characters. If a game does not load, switch the floppy turbo off |

For network problems, see [WLAN and network](/guides/network/#if-it-does-not-work).

## Make a log

1. Put an empty file `log.txt` into `amiga/sys` on the drive **PI4000**.
2. Start the Pi and repeat the problem.
3. [Switch off properly](/guides/getting-started/#switch-off-properly). The file now holds what happened.
4. Delete the file afterwards, because logging slows the Amiga down a little.

## Report a problem

First look at the [known issues](/help/known-issues/). Then open an
[issue on GitHub](https://github.com/simplemusic-repo/Pi4000/issues) with your Pi model, the Pi4000 version from the F11
menu, what you did, and the log. Read through the log before you post it, as issues are public.
