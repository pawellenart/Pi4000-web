---
title: Kickstart ROMs
description: Add your own Kickstart ROM to Pi4000 and choose it in the menu.
head:
  - tag: title
    content: "Amiga Kickstart ROMs on the Raspberry Pi | Pi4000"
---

Without a Kickstart ROM, Pi4000 starts with the free AROS. Many Amiga programs need the original.

Kickstart ROMs are copyrighted, so bring your own. Legal sources are a dump from your own Amiga,
[Amiga Forever](https://www.amigaforever.com/) by Cloanto, and AmigaOS 3.2 by [Hyperion](https://www.hyperion-entertainment.com/).

## Add a ROM

Copying the file is not enough, because a new card is set to AROS.

1. Copy the ROM into `amiga/rom` on the drive **PI4000**. Do not put it into a subfolder.
2. Start the Pi and press **F11 → System → Kickstart**.
3. Press Left or Right until your file is shown, then choose **Save**. The Pi restarts with it.

With Kickstart 3.1 and no disk, you now see its "insert disk" picture. That is correct.

## Which file

For an A4000, take **Kickstart 3.1** (version 40) and name it `kick31.rom`.

- **Size:** the file must be exactly 262144, 524288, 1048576 or 2097152 bytes (256 KB, 512 KB, 1 MB or 2 MB). Files from
  Amiga Forever are a few bytes longer, see below.
- **Name:** you can choose it freely, as Pi4000 reads the version from the contents. Only keep `aros` out of the names of
  other ROMs.
- **Byte-swapped dumps** are recognised and corrected.

:::caution[Kickstart 3.1 is not always the same]
There is one for each kind of Amiga. With the one for the A500, A600 and A2000 (40.63), AmigaVision stayed grey for a user. With the one for the
A1200 (40.68) it started ([issue 52](https://github.com/simplemusic-repo/Pi4000/issues/52)).
:::

If a ROM has no readable version, its name decides:

| Name | Version |
| --- | --- |
| `kick13.rom` | 34 |
| `kick20.rom` | 37 |
| `kick30.rom` | 39 |
| `kick31.rom` | 40 |
| `kick314.rom` | 46 |
| `kick32.rom` | 47 |

Kickstart 1.3 has hardly been tested.

## ROMs from Amiga Forever

These ROMs are encrypted. Copy the file `rom.key` from Amiga Forever into `amiga/rom` as well (since v1.39). If the menu
shows **ROM.KEY MISSING**, that file is not there.

## What the menu choices mean

| Menu | Meaning |
| --- | --- |
| a file name | This file. If it is missing, another ROM of the same version, or else AROS |
| `AUTO …` | The first Kickstart 3.1 in `amiga/rom`, or else AROS |
| `AROS` | The free AROS, as set on a new card |
| `BUILT-IN` | The ROM inside the boot partition, also AROS |

**F11 → Defaults** sets the choice back to AROS.
