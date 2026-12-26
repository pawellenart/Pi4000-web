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
- Some programs that work a lot in Chip RAM are slow, as on a real A4000. In the one report so far, **Chip RAM speed** set to
  Fast did not help ([issue 24](https://github.com/simplemusic-repo/Pi4000/issues/24)).
- Kickstart 1.3 has hardly been tested.
- Pi4000 does not emulate a CD32 or CDTV. [CD32 games](/guides/cd-rom/#cd32-games) need extra software on the Amiga, and none has been
  tested.

## Disks

- Copying files into a hard disk image can be slow. On a Pi 4, a user measured about 1.3 MB/s
  ([issue 36](https://github.com/simplemusic-repo/Pi4000/issues/36)).
- Hard disk files of 1 GiB or more that were formatted with v1.48 or older are only partly used by Kickstart 3.1. For the
  full size, make a new disk and copy the files over.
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
- USB sound cards must be USB Audio Class 1.
- If sound or picture stall now and then, add `aga.nosleep` to `cmdline.txt` on the drive **PI4000-BOOT**. This switches
  power saving off.

## Network

- There is no WPA3-only, no WPA2-Enterprise and no IPv6, and the Amiga cannot use a wired network.
- The network share does not encrypt the transfer. Use it only at home.
- With **Own address**, other devices may still not reach the Amiga. It worked in a test on a Pi 500, but not for a user
  ([issue 21](https://github.com/simplemusic-repo/Pi4000/issues/21)).
- Copies from the Amiga to a network drive can be slow. A user got about 1 MB/s on a Pi 4. The reason was most likely the storage on
  their router ([issue 39](https://github.com/simplemusic-repo/Pi4000/issues/39)).
- If an upload breaks off, it leaves an incomplete file.

## Controllers

- On the Pi 4 and 400, only [some USB controllers](/guides/picture-sound-controllers/#usb-controllers) work, and the Pi 500 cannot use any yet.
- A USB and a Bluetooth controller go to the same port, so use one at a time.

## Clock

The Pi's clock stops while it is switched off. With WLAN, Pi4000 sets the time from the internet. Without it, set the time
in Prefs/Time.

## By model

See [Supported models](/hardware/models/) and [Raspberry Pi 500](/hardware/pi-500/).

## Fixed in newer versions

If you see one of these, [update](/guides/updating/).

| Problem | Fixed in |
| --- | --- |
| Display settings and volume are lost at every start, if the Amiga starts straight into a graphics card (RTG) screen. Set and save them once more after the update ([issue 44](https://github.com/simplemusic-repo/Pi4000/issues/44)) | v1.64 |
| No USB device works on a Compute Module 4 ([issue 45](https://github.com/simplemusic-repo/Pi4000/issues/45)) | v1.64 |
| The CD drive reads no image. This began with v1.57. The fix is not tested on a real Pi yet ([issue 43](https://github.com/simplemusic-repo/Pi4000/issues/43)) | v1.63 |
| WLAN does not connect at the first try after a quick restart. The fix was tested on a Pi 500 only | v1.63 |
| "Software Failure, DH0" while writing to a hard disk image. The fix is not tested on a Pi 3 or 4 yet | v1.60 |
| Sound crackles when a program shows an NTSC screen on a PAL Amiga, as AmigaVision does ([issue 27](https://github.com/simplemusic-repo/Pi4000/issues/27)) | v1.59 |
| After many Amiga resets, no floppy can be inserted | v1.53 |
