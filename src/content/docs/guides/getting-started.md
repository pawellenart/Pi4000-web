---
title: Getting started
description: From the SD card image to a running Amiga on the Raspberry Pi.
head:
  - tag: title
    content: "Getting started: an Amiga on your Raspberry Pi | Pi4000"
---

## What you need

- A [supported Raspberry Pi](/hardware/models/): 3A+, 3B, 3B+, Zero 2 W, 4, 400 or 500. The newer Pi 5 is
  [experimental](/hardware/pi-5/)
- A microSD card of 8 GB or more. Everything on it will be erased
- A PC or Mac with a card reader, to write the card
- A power supply that fits your Pi, best the official one
- An HDMI monitor or TV, a USB keyboard and a USB mouse
- The right cables:

  | Pi | Picture | Keyboard and mouse |
  | --- | --- | --- |
  | 3A+ | HDMI cable | A USB hub, as there is only one USB socket |
  | 3B, 3B+ | HDMI cable | Plug them in directly |
  | Zero 2 W | Mini HDMI cable or adapter | A micro USB adapter (OTG) and a USB hub |
  | 4, 5 | Micro HDMI cable or adapter | Plug them in directly |
  | 400, 500 | Micro HDMI cable or adapter | The keyboard is built in |

- For most Amiga software, [your own Kickstart ROM](/guides/kickstart/) and Workbench disks

## 1. Write the card

1. [Download](/download/) the image, `Pi4000v….img.xz`. You do not need to unpack it.
2. Write it to the card with the [Raspberry Pi Imager](https://www.raspberrypi.com/software/) or
   [balenaEtcher](https://etcher.balena.io/). In the Imager, choose **Use custom** at the end of the list of operating systems.
3. If the Imager asks whether to apply OS settings, answer **No**. Pi4000 is not Linux and does not read them. Newer versions of
   the Imager may not ask.
4. If Windows then offers to format the card, choose **Cancel**.

## 2. Start it for the first time

Put the card into the Pi, connect the monitor and keyboard, and then the power.

Pi4000 now makes the data partition **PI4000** on the rest of the card and copies the starter files into it. This takes a
few seconds.

:::caution
Do not switch off until the welcome window appears.
:::

![The welcome window, which lists the folders for your own files](../../../assets/welcome.png)

Press Enter on **Continue**. The Amiga is running, with the free AROS. It may say "Waiting for boot device". That is fine: a new card holds no disk
yet, so go on with [step 3](#3-add-your-own-files).

:::tip[No picture?]
A Pi 4, 400, 500 or 5 has two HDMI sockets, and Pi4000 uses only the first one, HDMI0. On a Pi 500 and 5, it is the one next to the power
socket. On a Pi 4 or 400, try the other one.
:::

:::tip[No sound on a Pi 3?]
At first, a Pi 3A+, 3B or 3B+ sends the sound to its headphone jack, and HDMI is silent. For sound over HDMI, set
**F11 → Sound → Sound output** to **HDMI**, then choose **Save**.
:::

### Later starts are quicker

The first start looks at your Pi and remembers what it finds. Since v1.77, the next ones are quicker. On a Pi 400, the Workbench was there about
2.5 seconds after Pi4000 started. The Pi's own start comes before that. The Pi 500 and 5 do not have this yet.

:::note[A new HAT or a PoE fan?]
Pi4000 does not notice it by itself, so the fan may stand still. Set **F11 → System → Quick start** to **Off**, choose **Save**, and start
the Pi once. Then switch it on again.
:::

## 3. Add your own files

[Switch off](#switch-off-properly), put the card into your PC and open the drive **PI4000**:

| Your file | Goes into |
| --- | --- |
| Kickstart ROMs | `amiga/rom` |
| Floppies (`.adf`) | `amiga/adf` |
| Hard disk images (`.hdf`) | `amiga/hdf` |
| Folders to use as hard disks | `amiga/hdd` |
| CD images | `amiga/iso` |

With [WLAN](/guides/network/) you can also do this without taking the card out.

## 4. Choose them

Put the card back into the Pi and start it.

| Keys | Opens |
| --- | --- |
| **F11** or **Ctrl + Esc** | Settings, such as [Kickstart](/guides/kickstart/) and [hard disks](/guides/disks-and-workbench/) |
| **F12** or **Ctrl + Tab** | Floppies |

On a Pi 400, use the ones with Ctrl. In the menus, Up and Down choose, Left and Right change a value, Enter does it and Esc
goes back.

:::note
Settings only last after **F11 → Save**. For some of them, the Pi then restarts.
:::

## Switch off properly

Press **F11 → Power off**, or Ctrl + F10 (Fn + F10 on the Pi 400), and wait for **You can switch off now**. If you pull the
power earlier, the last changes can be lost.

![A small window says that Pi4000 is switching off and saving the drives](../../../assets/menu-off.png)

On the PC, eject the card before you take it out.

## Next

- [Set up your Kickstart ROM](/guides/kickstart/)
- [Install Workbench or use a hard disk you already have](/guides/disks-and-workbench/)
- [Get smooth scrolling, sound and controllers](/guides/picture-sound-controllers/)
