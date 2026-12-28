---
title: CD-ROM drive
description: Use ISO and CUE/BIN images as CDs in Pi4000 and install AmigaOS from a CD.
---

Pi4000 has a CD-ROM drive, **CD0**. The discs are image files on the SD card, and you can change them at any time.

## Insert a disc

1. Copy the image into `amiga/iso`, or into a folder in there.
2. Press **F11 → Drives → CD0**, then Enter, and choose the image. **Empty** takes the disc out.

| File | What it is |
| --- | --- |
| `.iso` | The usual CD image |
| `.cue` with `.bin` | Data and audio tracks. Keep the files in one folder |
| `.bin` alone | Raw sectors |

:::caution[Update to v1.63 or newer]
From v1.57 to v1.62, the drive could not read any image, and `CD0:` said "no disk present". Your setup can stay as it is: just
[update](/guides/updating/). The fix was tested on a PC, but not on a real Pi yet
([issue 43](https://github.com/simplemusic-repo/Pi4000/issues/43)).
:::

## Make the Amiga see the drive

As on a real Amiga, the drive needs a CD file system.

### The simplest way

Set **F11 → Drives → CD0 automatic** to **On**, then **Save** (since v1.48). From then on, `CD0` is there at every start.
Nothing is installed on your Amiga's disks, and it works with any Workbench and any boot floppy.

This has been tested on a PC, but not on a real Pi yet. If it does not work for you, use the
installer below.

It is off on a new card, because it takes the place of a `CD0` your system may already have.

### With the installer

To install the CD file system on your Amiga's own disk instead:

1. Press **F11 → Drives**, set a free drive such as DH1 to `[tools]`, then **Save**.
2. On the Workbench, open the drive `tools`, then `cd-rom`, and double-click **CD-ROM-Install**.
3. Insert a disc. It shows up on the Workbench under its own name.

Afterwards you can set the DH drive back to **Off**. The installer works with Workbench 3.0, 3.1, 3.2, 3.5 and 3.9.

## Install AmigaOS from a CD

This uses **CD0 automatic**, so it has not been tested on a real Pi yet either.

1. Set **CD0 automatic** to **On**, then **Save**.
2. Insert the CD image in **F11 → Drives → CD0**.
3. Start from the Install floppy with **F12**. `CD0:` is there, and you can install as usual.

## Music from CDs

Since v1.68, Pi4000 plays the audio tracks of a `.cue` with its `.bin`. Use a CD player on the Workbench, or a game that starts the music
with SCSI commands. **F11 → Sound → CD music** sets how loud it is.

- An `.iso` has no audio tracks. Tracks stored as `.mp3`, `.ogg` or `.wav` files are not played.
- The music stops when the Amiga reads files from the CD, as with a real drive.

This has not been tested on a real Pi yet.

## CD32 games

Pi4000 does not emulate a CD32. CD32 games need extra software on the Amiga for that, such as the CD32 emulation of IDEfix97, set to
`bmhd.device`, unit 4. Nobody has tried this with Pi4000 yet. For the controls, see [CD32 pad](/guides/picture-sound-controllers/#cd32-pad).

## More

Setting it up by hand, other CD file systems and the supported commands are described in the
[technical notes](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/CDROM.md).
