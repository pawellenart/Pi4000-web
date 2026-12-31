---
title: Floppies, hard disks and Workbench
description: Use ADF and HDF files and USB sticks with Pi4000, install Workbench 3.1 and run games.
head:
  - tag: title
    content: "Amiga ADF, HDF and Workbench on Raspberry Pi | Pi4000"
---

## Floppies

Copy `.adf` files into `amiga/adf`. Subfolders are fine.

**F12** opens the floppy menu. Left and Right choose the drive, Up and Down the disk, and Enter inserts it.
`< new blank disk >` makes an empty one. In a long list, a letter jumps to the next name that starts with it, and Shift with Up or Down
turns a page (since v2.01).

![The floppy menu](../../../assets/menu-f12.png)

- **Saving works.** Whatever the Amiga writes goes into the `.adf` file a few seconds later. Keep a copy of disks that
  matter to you.
- **Games on several disks:** put disk 2 into DF1, or change the disk in DF0 when the game asks.
- **Size:** a normal disk is exactly 901120 bytes and an HD disk 1802240 bytes. Other sizes are not shown.
- **Long names:** keep file and folder names to 95 characters, including `.adf`. Before v2.00, the limit was 63.

## Real floppy disks

Since v2.00, Pi4000 can read real Amiga disks from a PC floppy drive on a USB adapter.

:::note[Beta, and read only]
Nothing is ever written to your disks. Users tested it on a Pi 400 and a Zero 2 W. It should also work on a Pi 3, 4 and 500, but this is not
tested yet.
:::

You need:

- a 3.5" **PC** floppy drive with its cable and power. A drive from an Amiga does not work yet
- one of these adapters:
  - a [Greaseweazle](https://github.com/keirf/greaseweazle/wiki) with the latest firmware
  - a [DrawBridge](https://amiga.robsmithdev.co.uk) with an FTDI chip and firmware 1.8 or newer. Boards with a CH340 chip and the Arduino Uno
    do not work yet
- normal Amiga disks with 880 KB. HD disks do not work yet

1. Plug the adapter into the Pi. A Zero 2 W needs a USB hub for it.
2. Set **F11 → Drives → Real floppy** to **DF0** or **DF1**, then **Save**. The Pi restarts.
3. Put in a disk. The first time, it loads about as slowly as on a real Amiga.

The same row in the menu shows how it is going:

| Shown | Meaning |
| --- | --- |
| `not found` | There is no adapter on USB |
| `starting` | The adapter was found. A DrawBridge takes a few seconds |
| `old firmware` | Update the adapter's firmware on a PC |
| `no drive` | The adapter answers, but the drive does not. Check its cable and power |
| `no disk` | All is well, and the drive is empty |
| `disk in` | There is a disk in the drive |

- **Changing disks:** leave the drive empty for a few seconds, so that Pi4000 notices it.
- **Some copy-protected games stop while loading**, such as Cannon Fodder. Use their WHDLoad version.

More details are in the project's [notes on real floppies](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/REAL-FLOPPY.md).

## Hard disks

Pi4000 takes up to 16 hard disks, DH0 to DH15. Before v2.03 there were four. The menu shows DH4 as soon as DH3 is in use, and so on.
**DH0 starts the system.** Each can be one of two kinds:

| Kind | Example | In the menu | Good for |
| --- | --- | --- | --- |
| Image | `amiga/hdf/Work.hdf` | `Work.hdf` | Complete systems, existing WinUAE images |
| Folder | `amiga/hdd/Work/` | `[Work]` | Swapping files with the PC |

![The Drives page, with an image as DH0, the tools folder as DH1 and a USB stick to mount](../../../assets/menu-drives.png)

An image may also be one folder deeper, such as `amiga/hdf/ClassicWB/System.hdf`. In `amiga/hdd`, every folder is a disk of its own.

**Switch off with F11 → Power off.** Since v1.62, the Pi 4, 400 and 500 collect small writes to an image for a moment, to copy
faster. If you pull the power while the Amiga is writing, up to 64 KB can be lost.

### Use one you already have

1. Copy it onto the card as in the table.
2. Press **F11 → Drives → DH0**, then Left or Right until it is shown.
3. Choose **Save**. The Pi restarts from it.

A system made for another Amiga may need another Kickstart. AmigaOS 3.2 needs its own 3.2 ROM, and Workbench 3.1 goes with
Kickstart 3.1.

### Make an empty one

Press **F11 → Drives → New hard disk**. Left and Right set the size, from 50 MB to 2 GB, or **Folder** for an empty folder drive.
Press **Enter**. The new disk is called `Neu1.hdf`, and the new folder `Neu1`. Choose it for one of the drives, then **Save**. An image
must then be formatted on the Workbench, as [below](#install-workbench-31).

## USB sticks

Since v1.57, the Pi 4, 400 and 500 show a USB stick on the Workbench as the drive `USB0:`, under the stick's own name. The Pi 3
and Zero 2 W cannot do this yet.

:::note[Tested on a Pi 4 and a Pi 500]
An exFAT stick worked on a Pi 500, and a stick worked on a Pi 4. FAT32 sticks and the Pi 400 have not been tested yet.
:::

1. Plug in the stick.
2. Press **F11 → Drives → USB stick**. The row shows its size, for example `7.4 GB: mount`. Press **Enter**, and the drive
   appears on the Workbench.
3. **Before you pull the stick out**, go to the same row, which now shows its name and `eject`, and press **Enter**.

To have sticks appear by themselves, set **F11 → Drives → USB automatic** to **On** and choose **Save**.

- **You can only copy from the stick**, not to it. The Amiga says that the disk is write-protected.
- **It can take a while** until a stick appears. With **USB automatic** on, the Pi may also start more slowly. Plug the stick in after
  the start instead. Many small files also copy slowly.
- **FAT32 and exFAT** are supported, and one stick at a time. With `no FAT32/exFAT` in the menu, format the stick again on a PC. This
  erases it. Sticks formatted as FAT16 or on an Amiga do not work.

## Install Workbench 3.1

You need Kickstart 3.1, already [chosen in the menu](/guides/kickstart/), and the Workbench 3.1 floppies as `.adf` files in
`amiga/adf`.

1. Press **F11 → Drives → New hard disk**. Left and Right set the size, and 500 MB is plenty. Press **Enter** and wait until
   `Neu1.hdf made` is shown.
2. Set **DH0** to `Neu1.hdf` and choose **Save**. The Pi restarts.
3. Press **F12** and insert the `Install` disk in DF0. If the Amiga does not start from it, choose **RESET** in the same menu.
4. Click the unformatted DH0 icon once, hold the right mouse button and choose **Icons → Format Disk**. Name it `System`,
   switch **Fast File System** on and choose **Quick Format**.
5. Open the `Install` disk and start the installation. Change disks with F12 when it asks for one.
6. At the end, remove the floppy and reset. The Amiga starts from DH0.

You do not need HDToolBox or partitions. The wording differs a little between Workbench versions.

To install AmigaOS from a CD, see [CD-ROM drive](/guides/cd-rom/#install-amigaos-from-a-cd).

## Games

- **Installed with WHDLoad:** these games cause the least trouble.
- **Runs too fast:** set **F11 → System → CPU speed** to `68020` or `68000`, or
  [set it for one WHDLoad game](#cpu-speed-for-one-game).
- **Does not load from floppy:** switch off **F11 → Drives → Floppy turbo**.
- **AmigaVision** needs v1.59 or newer. Before, its music crackled, or it did not start. Tested on a Pi 400.

### CPU speed for one game

The Shell command `CPUSpeed` (since v1.52) slows down one WHDLoad game, while the Workbench stays at full speed. Since v1.65 it waits
until the new speed applies, so that the game does not start too early. This was tested on a Pi 400.

1. Press **F11 → Drives**, set a free drive such as DH1 to `[tools]`, then **Save**.
2. In a Shell, type `copy tools:cpuspeed/CPUSpeed C:`
3. Add these lines to the tooltypes of the game's icon:

```
ExecuteStartup=CPUSpeed A1200
ExecuteCleanup=CPUSpeed RESTORE
```

`CPUSpeed LIST` shows all speeds. If the folder `cpuspeed` is missing, see [Updating](/guides/updating/).

Since v1.66, `CPUSpeed` also sets the [Chip RAM speed](#slow-programs-on-the-workbench):

| Command | What it does |
| --- | --- |
| `CPUSpeed` | Shows both speeds |
| `CPUSpeed CHIP=REAL` | Chip RAM at 7 MHz, as on a real A4000 |
| `CPUSpeed CHIP=FAST` | Chip RAM without this limit |
| `CPUSpeed A1200 CHIP=REAL` | Sets both at once |
| `CPUSpeed RESTORE` | Brings both back |

If you copied `CPUSpeed` to `C:` before v1.66, do step 2 again. The old command does not know `CHIP=`.

**The demo 9 Fingers** by Spaceballs needs this earlier. Type `CPUSpeed A1200 CHIP=REAL` in a Shell before you start it with WHDLoad, and
`CPUSpeed RESTORE` afterwards. It then ran without picture errors on a Pi 400. In the tooltypes it did not help.

## Systems made for UAE

Some ready-made systems and game launchers expect the emulator UAE, such as Coffin R65 or Amiga Game Selector (AGS). For these, set
**F11 → System → Compatibility** to **UAE**, then **Save**. It then restarts.

- **Sound:** the driver `uae.audio` plays over HDMI. You do not have to install anything. It cannot record.
- **CPU speed:** launchers can set it for each game with `uae-configuration`. Its other settings have no effect.

Leave it **Off** for everything else. A user tested both on a Pi 400. The versions that came out, v2.02 and v2.03, were tested on a PC only.

## Old programs and Fast RAM

Some old programs only know 24-bit addresses, which end at 16 MB. Memory above that confuses them. Since v1.91 you can give the Amiga less:

1. Set **F11 → Memory → Fast RAM** to **8 MB (Zorro II)**.
2. Choose **Save**. The Pi restarts.

The Amiga then has these 8 MB and no other Fast RAM. For everything else, **Max** is right, as on a new card. A user confirmed
that it works ([issue 63](https://github.com/simplemusic-repo/Pi4000/issues/63)).

## Slow programs on the Workbench

As on a real A4000, the CPU reaches Chip RAM only at 7 MHz. This makes some programs slow, for example when unpacking files.
Since v1.53 you can set **F11 → System → Chip RAM speed** to **Fast**. Some games and demos may then run differently.

Do not expect too much from it: in the one report so far, it made no difference
([issue 24](https://github.com/simplemusic-repo/Pi4000/issues/24)).
