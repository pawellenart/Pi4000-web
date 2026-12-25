---
title: CD-ROM drive
description: Use ISO and CUE/BIN images as CDs in Pi4000 and install AmigaOS from a CD.
---

Pi4000 has a CD-ROM drive, **CD0**. The discs are image files on the SD card, and you can change them at any time.

## Insert a disc

1. Copy the image into `amiga/iso`.
2. Press **F11 → Drives → CD0**, then Enter, and choose the image. **Empty** takes the disc out.

| File | What it is |
| --- | --- |
| `.iso` | The usual CD image |
| `.cue` with `.bin` | Data and audio tracks. Keep the files in one folder |
| `.bin` alone | Raw sectors |

Audio tracks are listed but not played.

:::caution[Update to v1.63 or newer]
From v1.57 to v1.62, the drive could not read any image, and `CD0:` said "no disk present". Your setup can stay as it is: just
[update](/guides/updating/). The fix was tested on a PC, and no test on a real Pi is on record yet
([issue 43](https://github.com/simplemusic-repo/Pi4000/issues/43)).
:::

## Make the Amiga see the drive

As on a real Amiga, the drive needs a CD file system.

### The simplest way

Set **F11 → Drives → CD0 automatic** to **On**, then **Save** (since v1.48). From then on, `CD0` is there at every start.
Nothing is installed on your Amiga's disks, and it works with any Workbench and any boot floppy.

This has been tested on a PC bench, but no test on a real Pi is on record yet. If it does not work for you, use the
installer below.

It is off on a new card, because it takes the place of a `CD0` your system may already have.

### With the installer

To install the CD file system on your Amiga's own disk instead:

1. Press **F11 → Drives**, set a free drive such as DH1 to `[tools]`, then **Save**.
2. On the Workbench, open the drive `tools`, then `cd-rom`, and double-click **CD-ROM-Install**.
3. Insert a disc. It shows up on the Workbench under its own name.

Afterwards you can set the DH drive back to **Off**. The installer works with Workbench 3.0, 3.1, 3.2, 3.5 and 3.9.

## Install AmigaOS from a CD

This uses **CD0 automatic**, so it is not proven on a real Pi yet either.

1. Set **CD0 automatic** to **On**, then **Save**.
2. Insert the CD image in **F11 → Drives → CD0**.
3. Start from the Install floppy with **F12**. `CD0:` is there, and you can install as usual.

## More

Setting it up by hand, other CD file systems and the supported commands are described in the
[technical notes](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/CDROM.md).
