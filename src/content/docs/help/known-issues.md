---
title: Known issues
description: The most important current limits of Pi4000.
---

Pi4000 is still in development. These are the limits you are most likely to meet. The complete list is
[on GitHub](https://github.com/simplemusic-repo/Pi4000/blob/main/KNOWN_ISSUES.md).

## Compatibility

- The CPU is always a 68040. **CPU speed** slows it down roughly to that of older models, but it is not cycle exact.
- WHDLoad games and RTG programs differ from title to title.
- In Lionheart, bands of the picture can still flash. v1.58 made this better, but did not cure it.
- The demo Absolute Inebriation needs **CPU speed** set to `68000`, and may still stop in a later part
  ([issue 58](https://github.com/simplemusic-repo/Pi4000/issues/58)).
- Some programs that work a lot in Chip RAM are slow, as on a real A4000. In the one report so far, **Chip RAM speed** set to
  Fast did not help ([issue 24](https://github.com/simplemusic-repo/Pi4000/issues/24)).
- Kickstart 1.3 has hardly been tested.
- On a user's Pi 4, Doom shows picture faults and quits after a few seconds ([issue 67](https://github.com/simplemusic-repo/Pi4000/issues/67)).
- Pi4000 does not emulate a CD32 or CDTV. [CD32 games](/guides/cd-rom/#cd32-games) need extra software on the Amiga, and none has been
  tested.

## Disks

- Copying many small files into a hard disk image can be slow. On a user's Pi 4, copies ran at 1.3 to 3.9 MB/s
  ([issue 36](https://github.com/simplemusic-repo/Pi4000/issues/36)).
- Hard disk files of 1 GiB or more that were formatted with v1.48 or older are only partly used by Kickstart 3.1. For the
  full size, make a new disk and copy the files over.
- On a user's Pi 3, installing software to a folder drive stops with "Please replace volume". v1.88 tried to fix this, but it still happens with
  v1.93 ([issue 62](https://github.com/simplemusic-repo/Pi4000/issues/62)).
- Folder drives do not keep Amiga protection bits, comments and dates. AmigaOS cannot open files over 4 GB in them.
- File names of disk images can have at most 63 characters.
- [USB sticks](/guides/disks-and-workbench/#usb-sticks) can only be read, must be FAT32 or exFAT, and do not work on the Pi 3 and
  Zero 2 W. On a Pi 4, it can take a while until one appears.
- If you pull the power right after saving, the last changes are lost. With a hard disk image on a Pi 4, 400 or 500, this can be up to
  64 KB since v1.62. Use **F11 → Power off**.
- Music from CDs, new in v1.68, has not been tested on a real Pi yet.

## Picture and sound

- On a Pi 3A+, 3B or 3B+, HDMI is silent until you set **F11 → Sound → Sound output** to **HDMI**.
- Some PC monitors show a 50 Hz signal at 60 Hz, so scrolling stutters. Another monitor or a TV helps.
- With **Smooth scrolling** set to **HDMI lockstep**, some monitors go black for a moment now and then. Choose **On** instead.
- USB sound cards must be USB Audio Class 1.
- If sound or picture stall now and then, add `aga.nosleep` to `cmdline.txt` on the drive **PI4000-BOOT**. This switches
  power saving off.

## Network

- There is no WPA3-only, no WPA2-Enterprise and no IPv6, and the Amiga cannot use a wired network.
- The network share does not encrypt the transfer. Use it only at home.
- With **Own address**, other devices may still not reach the Amiga. It worked in a test on a Pi 500, but not for a user
  ([issue 21](https://github.com/simplemusic-repo/Pi4000/issues/21)).
- Copies from the Amiga to a network drive can be slow. On a Pi 4, a user got about 0.5 MB/s to a Mac, and up to 2 MB/s to a fast USB stick on
  their router ([issue 36](https://github.com/simplemusic-repo/Pi4000/issues/36)).
- On a user's Pi 3, the WLAN stopped during long copies from the network share. v1.89 has not cured it, and the cause is not known yet
  ([issue 61](https://github.com/simplemusic-repo/Pi4000/issues/61)).
- On a user's Pi 4, a network drive was missing again after the first start with v1.93, although `WaitNet` is used
  ([issue 59](https://github.com/simplemusic-repo/Pi4000/issues/59)).
- If an upload breaks off, it leaves an incomplete file.

## Controllers

- On the Pi 4 and 400, many [USB controllers](/guides/picture-sound-controllers/#usb-controllers) should work, but only a few have been tested.
  The Pi 500 and 5 cannot use any yet.
- The Pi 500 and 5 take only one Bluetooth controller at a time, so no two players over Bluetooth yet. A second one is refused while the first is
  connected. A paired controller with Bluetooth LE that does not connect can block the place: switch it off.
- On a Pi 3, Xbox controllers with a cable give only directions and fire.
- A USB and a Bluetooth controller go to the same port, so use one at a time.

## Start

A HAT or a PoE fan that you add later is not found until you switch
[Quick start](/guides/getting-started/#later-starts-are-quicker) off for one start.

## Clock

The Pi's clock stops while it is switched off. With WLAN, Pi4000 sets the time from the internet. Without it, set the time
in Prefs/Time.

## By model

The Raspberry Pi 5 is [experimental](/hardware/pi-5/), and only the newer board, "Rev 1.1", is supported.

See also [Supported models](/hardware/models/) and [Raspberry Pi 500](/hardware/pi-500/).

## Fixed in newer versions

If you see one of these, [update](/guides/updating/).

| Problem | Fixed in |
| --- | --- |
| The buttons of a Bluetooth controller go dead during a game. The fix is tested on a Pi 500 only, with a test version | v1.91 |
| A paired Bluetooth controller connects, but then only blinks. The fix is tested on a Pi 500 only, with a test version | v1.91 |
| A PlayStation 4 controller could press a button that nobody pressed, after about 17 minutes over Bluetooth. The fix is tested on a Pi 500 only, with a test version | v1.90 |
| An Xbox controller is connected over Bluetooth, but its light blinks and no button works. [Pair it again](/guides/picture-sound-controllers/#bluetooth-controllers) after the update ([issue 60](https://github.com/simplemusic-repo/Pi4000/issues/60)) | v1.87 |
| A network drive is missing after the first start, although `WaitNet` is used. One user has it again with v1.93 ([issue 59](https://github.com/simplemusic-repo/Pi4000/issues/59)) | v1.84 |
| Wrong colours in Toki while the screen moves. The fix is not tested on a real Pi yet ([issue 57](https://github.com/simplemusic-repo/Pi4000/issues/57)) | v1.82 |
| The demo Rampage hangs in its second scene. The fix is not tested on a real Pi yet ([issue 58](https://github.com/simplemusic-repo/Pi4000/issues/58)) | v1.81 |
| A USB mouse stops after a few seconds on a Pi 4, 400 or 500 ([issue 53](https://github.com/simplemusic-repo/Pi4000/issues/53)) | v1.78 |
| Files on the card are damaged after they were replaced or emptied over the network share while in use. [Check the card](/whats-new/#v169) once | v1.69 |
| Display settings and volume are lost at every start, if the Amiga starts straight into a graphics card (RTG) screen. Set and save them once more after the update ([issue 44](https://github.com/simplemusic-repo/Pi4000/issues/44)) | v1.64 |
| No USB device works on a Compute Module 4 ([issue 45](https://github.com/simplemusic-repo/Pi4000/issues/45)) | v1.64 |
| The CD drive reads no image. This began with v1.57. The fix is not tested on a real Pi yet ([issue 43](https://github.com/simplemusic-repo/Pi4000/issues/43)) | v1.63 |
| WLAN does not connect at the first try after a quick restart. The fix was tested on a Pi 500 only | v1.63 |
| "Software Failure, DH0" while writing to a hard disk image. The fix is not tested on a Pi 3 or 4 yet | v1.60 |
| Sound crackles when a program shows an NTSC screen on a PAL Amiga, as AmigaVision does ([issue 27](https://github.com/simplemusic-repo/Pi4000/issues/27)) | v1.59 |
| After many Amiga resets, no floppy can be inserted | v1.53 |
