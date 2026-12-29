---
title: Troubleshooting
description: Fixes for common Pi4000 problems, and how to make a log.
---

## Starting, picture and sound

| What you see | What to do |
| --- | --- |
| Black screen, or only the Pi's rainbow picture | On a Pi 4, 400, 500 or 5, try the other HDMI socket first. On a Pi 500 and 5, the right one is next to the power socket. If that does not help, see [The screen stays black](#the-screen-stays-black) |
| "Pi4000 does not run on this Raspberry Pi" | You have the older Pi 5, "Rev 1.0", which is [not supported](/hardware/pi-5/#which-board-do-you-have) |
| No sound | A Pi 3A+, 3B or 3B+ uses the headphone jack at first. For sound over HDMI, set **F11 → Sound → Sound output** to **HDMI**, then **Save**. Also check **Volume** there, and that your monitor has speakers |
| Scrolling stutters | Set the HDMI output to [720p or 1080p](/guides/picture-sound-controllers/#smooth-scrolling). If it only hitches about every 12 seconds, set [Smooth scrolling](/guides/picture-sound-controllers/#the-small-hitch-every-12-seconds) to **On** |
| The Pi gets very hot or freezes | See [The Pi gets too hot](#the-pi-gets-too-hot) |
| Settings are gone after a restart | Choose **F11 → Save** after changing them. If only the display settings and the volume are lost, [update](/guides/updating/) to v1.64 or newer, then set and save them again |
| A new fan or HAT does nothing | Switch [Quick start](/guides/getting-started/#later-starts-are-quicker) off for one start |
| A keyboard, mouse or controller is missing after the start | Set **F11 → System → Quick start** to **Off**, then **Save**. If the menu does not open, see [The start does not finish](#the-start-does-not-finish) |
| No drive PI4000 on the PC | It appears after the first start in the Pi. Windows may also need a drive letter, which you set in Disk Management |

### The screen stays black

Put the card into your PC, open `config.txt` on the drive **PI4000-BOOT**, and set these lines:

```ini
pi4000_hdmi=auto
hdmi_group=0
```

Pi4000 then uses the monitor's own default.

### The start does not finish

Put the card into your PC, open `amiga/dat/bm-amiga.ini` on the drive **PI4000**, and set `quickstart=off`. Pi4000 then starts the normal, slower way.

### The Pi gets too hot

Emulating a fast Amiga is hard work for the Pi, and it can get hot. A Pi 4 needs a heatsink with a fan, or a case that cools it well.

1. Set **F11 → Display → Monitor** to **On**. The temperature now stays in the top right corner. Green is fine, yellow means
   the limit is reached, and red means that the Pi slows itself down or gets too little power. Since v1.59, **Save** keeps this
   setting.
2. Set **F11 → System → Pi clock** to 90% or 80%, then **Save**. The Pi stays cooler and the Amiga gets a little slower.

If it is red although the Pi is cool, try the official power supply.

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
| "Software Failure" with DH0 while files are copied | Reset the Amiga, and [update](/guides/updating/) to v1.60 or newer |
| `CD0:` says "no disk present" with every image | [Update](/guides/updating/) to v1.63 or newer |
| A USB stick does not appear | Mount it in **F11 → Drives → USB stick**, and give it time. It needs v1.57, a Pi 4, 400 or 500, and [FAT32 or exFAT](/guides/disks-and-workbench/#usb-sticks) |
| "Please replace volume" while software is installed to a folder drive | Not solved yet ([issue 62](https://github.com/simplemusic-repo/Pi4000/issues/62)). A [log](#make-a-log) helps to find the cause |
| AmigaVision stays grey | Try another [Kickstart 3.1](/guides/kickstart/#which-file), such as the one for the A1200 |
| A USB mouse stops after a few seconds | [Update](/guides/updating/) to v1.78 or newer |
| A USB controller does nothing | On a Pi 4 or 400, [update](/guides/updating/) to v1.72 or newer. See [which ones](/guides/picture-sound-controllers/#usb-controllers) should work. None do on a Pi 500 or 5 yet |
| The menu says "only one controller" | A Pi 500 or 5 takes one Bluetooth controller at a time. Switch the first one off and wait up to half a minute |
| A Bluetooth controller is connected, but does nothing | [Update](/guides/updating/) to v1.87 or newer and [pair it again](/guides/picture-sound-controllers/#bluetooth-controllers) |
| A floppy is missing or does not load | Shorten its name to 63 characters. If a game does not load, switch the floppy turbo off |

For network problems, see [WLAN and network](/guides/network/#if-it-does-not-work).

## Make a log

1. Set **F11 → System → Log** to **On**. It works at once, and you do not need **Save**.
2. Repeat the problem.
3. [Switch off properly](/guides/getting-started/#switch-off-properly) and put the card into your PC. The log is the file `log.txt` in `amiga/sys` on
   the drive **PI4000**.
4. Set **Log** to **Off** afterwards, because logging slows the Amiga down a little.

**No picture, or older than v1.94?** Put an empty file `log.txt` into `amiga/sys` on the drive **PI4000**, then start the Pi. This works as long as you
have never used the switch in the menu. Before v1.94, delete the file to stop logging.

If copying is slow, [update](/guides/updating/) to v1.62 or newer first. If it still is, make a log while you copy. It shows for every
second how fast the drives, the SD card and WLAN were. Since v1.64 it also shows where a copy over the network has to wait. For copies,
it records only sizes and times, not what is in your files.

## Report a problem

First look at the [known issues](/help/known-issues/). Then open an
[issue on GitHub](https://github.com/simplemusic-repo/Pi4000/issues) with your Pi model, the Pi4000 version from the F11
menu, what you did, and the log. Read through the log before you post it, as issues are public.
