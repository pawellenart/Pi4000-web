---
title: SD card and settings file
description: The folders on the Pi4000 SD card and the entries of A4000.uae.
---

The card has two drives. **PI4000-BOOT** is small and holds Pi4000 itself. **PI4000** holds your files and can be read on
Windows, macOS and Linux.

## Folders on PI4000

| Folder | Contents |
| --- | --- |
| `amiga/rom` | [Kickstart ROMs](/guides/kickstart/) |
| `amiga/adf` | Floppy images, also in subfolders |
| `amiga/hdf` | Hard disk images, also one folder deeper |
| `amiga/hdd` | Folders the Amiga sees as hard disks. `tools` has the installers for CD, network and [AHI sound](/guides/picture-sound-controllers/#ahi-sound-over-hdmi), and the commands `CPUSpeed` and `WaitNet` |
| `amiga/iso` | CD images, also one folder deeper |
| `amiga/config` | The settings file `A4000.uae` |
| `amiga/scr` | Your screenshots |
| `amiga/splash` | Your own start picture, `start.png` or `start.jpg` |
| `amiga/dat` | Pi4000's own files, such as menu settings, the clock and the WLAN password. [LEDs](/guides/leds/) and [joysticks on the Pi's pins](/guides/picture-sound-controllers/#joysticks-on-the-pis-pins) are set here, in `bm-amiga.ini`. So are `quickstart=off` and `smoothscroll=off`, if you cannot reach the menu |
| `amiga/sys` | `log.txt`, only for [finding faults](/help/troubleshooting/#make-a-log) |
| `amiga/sys/lang` | Your own [menu languages](/reference/keys-and-menus/#menu-language). Make this folder if you need it |
| `amiga/bt`, `amiga/wlan` | Firmware for the Pi's radio chip |

## The settings file

`amiga/config/A4000.uae` has the same format as in WinUAE and Amiberry. You can put your own file there under this name.
Pi4000 reads these entries and leaves all other lines as they are:

| Entry | Meaning |
| --- | --- |
| `kickstart_rom_file` | File in `amiga/rom`. Empty means Kickstart 3.1, `:AROS` means AROS |
| `chipset` | `aga` or `ecs`. `ocs` runs as ECS |
| `ntsc` | `false` for PAL, `true` for NTSC |
| `chipmem_size` | `1` = 512 KB, `2` = 1 MB, `4` = 2 MB |
| `bogomem_size` | Slow RAM, added to the Chip RAM |
| `z3mem_size`, `fastmem_size` | `128` and `0`: all the Fast RAM there is, as on a new card. `0` and `8`: only 8 MB (since v1.91) |
| `floppy0`, `floppy1` | Floppies inserted at the start |
| `cdimage0` | The disc in the CD drive |
| `bm_*` | Display settings, written when you save |

If you use a file from WinUAE that has `fastmem_size` but no `z3mem_size`, the Amiga gets only 8 MB of Fast RAM since v1.91. Set
**F11 → Memory → Fast RAM** to **Max** to get all of it.

The CPU is always a 68040, so `cpu_*` entries are ignored.
