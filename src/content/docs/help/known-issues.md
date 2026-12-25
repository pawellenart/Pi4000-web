---
title: Known issues
description: The most important current limits of Pi4000.
---

Pi4000 is still in development. These are the limits you are most likely to meet. The complete list is
[on GitHub](https://github.com/simplemusic-repo/Pi4000/blob/main/KNOWN_ISSUES.md).

## Compatibility

- The CPU is always a 68040. **CPU speed** slows it down roughly to that of older models, but it is not cycle exact.
- WHDLoad games and RTG programs differ from title to title.
- Up to v1.58, sound could crackle when a program showed an NTSC screen with the video standard set to PAL, as AmigaVision does.
  Update to v1.59 ([issue 27](https://github.com/simplemusic-repo/Pi4000/issues/27)).
- In Lionheart, bands of the picture can still flash. v1.58 made this better, but did not cure it.
- Some programs that work a lot in Chip RAM are slow, as on a real A4000. In the one report so far, **Chip RAM speed** set to
  Fast did not help ([issue 24](https://github.com/simplemusic-repo/Pi4000/issues/24)).
- Kickstart 1.3 has hardly been tested.
- Audio tracks on CDs are not played, and there is no CD32 or CDTV support.

## Disks

- Up to v1.59, writing to a hard disk image could stop the drive with "Software Failure, DH0". Update to v1.60. The fix was tested on a
  Pi 500, but not on a Pi 3 or 4 yet.
- Copying files into a hard disk image can be slow. On the Pi 4, 400 and 500, update to v1.62: a user's Pi 4 then copied at about 1.3
  instead of 0.4 MB/s ([issue 36](https://github.com/simplemusic-repo/Pi4000/issues/36)).
- Hard disk files of 1 GiB or more that were formatted with v1.48 or older are only partly used by Kickstart 3.1. For the
  full size, make a new disk and copy the files over.
- Folder drives do not keep Amiga protection bits, comments and dates. AmigaOS cannot open files over 4 GB in them.
- File names of disk images can have at most 63 characters.
- Up to v1.52, many Amiga resets used up Pi4000's memory, until floppies could no longer be inserted. Update to v1.53.
- [USB sticks](/guides/disks-and-workbench/#usb-sticks) can only be read, must be FAT32 or exFAT, and do not work on the Pi 3 and
  Zero 2 W. On a Pi 4, it can take a while until one appears.
- If you pull the power right after saving, the last changes are lost. With a hard disk image on a Pi 4, 400 or 500, this can be up to
  64 KB since v1.62. Use **F11 → Power off**.
- From v1.57 to v1.62, the CD drive could not read any image. Update to v1.63. The fix was tested on a PC, but not on a real Pi yet
  ([issue 43](https://github.com/simplemusic-repo/Pi4000/issues/43)).

## Picture and sound

- Up to v1.63, the settings in **F11 → Display** and the volume were lost at every start if the Amiga starts straight into a graphics card
  (RTG) screen. Update to v1.64, then set and save them once more. The user who reported it has not confirmed the fix yet
  ([issue 44](https://github.com/simplemusic-repo/Pi4000/issues/44)).
- Some PC monitors show a 50 Hz signal at 60 Hz, so scrolling stutters. Another monitor or a TV helps.
- USB sound cards must be USB Audio Class 1.
- If sound or picture stall now and then, add `aga.nosleep` to `cmdline.txt` on the drive **PI4000-BOOT**. This switches
  power saving off.

## Network

- There is no WPA3-only, no WPA2-Enterprise and no IPv6, and the Amiga cannot use a wired network.
- The network share does not encrypt the transfer. Use it only at home.
- With **Own address**, other devices may still not reach the Amiga. It worked in a test on a Pi 500, but not for a user
  ([issue 21](https://github.com/simplemusic-repo/Pi4000/issues/21)).
- Up to v1.62, WLAN often did not connect at the first try after a quick restart. Update to v1.63. The fix was tested on a Pi 500, but not
  on other models yet.
- Copies from the Amiga to a network drive can be slow: a user gets about 1 MB/s on a Pi 4. v1.62 helped only a little, and the cause is
  not known yet ([issue 39](https://github.com/simplemusic-repo/Pi4000/issues/39)).
- If an upload breaks off, it leaves an incomplete file.

## Controllers

- On the Pi 4 and 400, only [some USB controllers](/guides/picture-sound-controllers/#usb-controllers) work, and the Pi 500 cannot use any yet.
- A USB and a Bluetooth controller go to the same port, so use one at a time.

## Clock

The Pi's clock stops while it is switched off. With WLAN, Pi4000 sets the time from the internet. Without it, set the time
in Prefs/Time.

## By model

See [Supported models](/hardware/models/) and [Raspberry Pi 500](/hardware/pi-500/).
