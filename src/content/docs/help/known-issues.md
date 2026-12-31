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
- Games with the copy protection Rob Northen Copylock, such as Cannon Fodder, stop while loading, from an image or a real floppy. Use their WHDLoad
  version.
- On a Pi 500, the Amiga can stand still after you quit Duke Nukem 3D on a screen with 256 colours.
- On a user's Pi 4, Doom shows picture faults and quits after a few seconds ([issue 67](https://github.com/simplemusic-repo/Pi4000/issues/67)).
- Pi4000 does not emulate a CD32 or CDTV. [CD32 games](/guides/cd-rom/#cd32-games) need extra software on the Amiga, and none has been
  tested.

## Disks

- Copying many small files into a hard disk image can be slow. On a user's Pi 4, copies ran at 1.3 to 3.9 MB/s
  ([issue 36](https://github.com/simplemusic-repo/Pi4000/issues/36)).
- Hard disk files of 1 GiB or more that were formatted with v1.48 or older are only partly used by Kickstart 3.1. For the
  full size, make a new disk and copy the files over.
- Some SD cards stop in the middle of writing. This happened with one 128 GB card of a user, on a Pi 3 and a Pi 4. Four other cards were fine.
  Since v2.01, a Pi 4 or 400 brings such a card back after about a minute ([issue 62](https://github.com/simplemusic-repo/Pi4000/issues/62)). Better use another card.
- [Real floppy disks](/guides/disks-and-workbench/#real-floppy-disks) are a beta. They can only be read, and only with 880 KB.
- Folder drives do not keep Amiga protection bits, comments and dates. AmigaOS cannot open files over 4 GB in them.
- File names of disk images can have at most 95 characters.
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
- SFTP in Directory Opus 5 does not work for a user on a Pi 3A+ ([issue 89](https://github.com/simplemusic-repo/Pi4000/issues/89)). Normal FTP does.
- On a user's Pi 4, a network drive was missing again after the first start with v1.93, although `WaitNet` is used
  ([issue 59](https://github.com/simplemusic-repo/Pi4000/issues/59)).
- If an upload breaks off, it leaves an incomplete file.

## Controllers

- On the Pi 4, 400, 500 and 5, many [USB controllers](/guides/picture-sound-controllers/#usb-controllers) should work, but only a few have been
  tested, and none on a Pi 500.
- The Pi 500 and 5 take only one Bluetooth controller at a time, so no two players over Bluetooth yet. A second one is refused while the first is
  connected. A paired controller with Bluetooth LE that does not connect can block the place: switch it off.
- On a Pi 3, Xbox controllers with a cable give only directions and fire.
- A USB and a Bluetooth controller go to the same port, so use one at a time.

## Start

A HAT or a PoE fan that you add later is not found until you switch
[Quick start](/guides/getting-started/#later-starts-are-quicker) off for one start.

Without a hard disk, the keyboard did nothing for about 20 seconds after the start on a user's Zero 2 W, with v2.01 or newer
([issue 91](https://github.com/simplemusic-repo/Pi4000/issues/91)).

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
| Only a few keys work on an 8BitDo mechanical keyboard ([issue 82](https://github.com/simplemusic-repo/Pi4000/issues/82)) | v2.03 |
| F12 shows only some of the floppies in a big folder ([issue 84](https://github.com/simplemusic-repo/Pi4000/issues/84)) | v2.01 |
| Picasso96 screens with 256 colours stay grey on a Pi 500. The fix is not tested on a Pi 5 yet | v2.01 |
| Interlaced screens flicker on a new card, although **Flicker fixer** is on ([issue 80](https://github.com/simplemusic-repo/Pi4000/issues/80)) | v2.01 |
| A disk image with a long name "could not be read" ([issue 77](https://github.com/simplemusic-repo/Pi4000/issues/77)) | v2.00 |
| "No network found" when no network is saved yet ([issue 73](https://github.com/simplemusic-repo/Pi4000/issues/73)) | v1.98 |
| "Not enough memory" with thousands of files in a folder drive ([issue 65](https://github.com/simplemusic-repo/Pi4000/issues/65)) | v1.98 |
| WLAN stops during long copies from the network share on a Pi 3 ([issue 61](https://github.com/simplemusic-repo/Pi4000/issues/61)) | v1.95 |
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
