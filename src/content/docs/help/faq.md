---
title: Questions and answers
description: Short answers to what people ask first about Pi4000, and what the Amiga words mean.
head:
  - tag: title
    content: "Questions about the Amiga on a Raspberry Pi | Pi4000"
---

## About Pi4000

### Is it an emulator?

Yes. Pi4000 copies the processor and the chips of an Amiga 4000 in software. Unlike most emulators, it needs no Linux or Windows below it:
it runs directly on the Raspberry Pi. This is called "bare metal".

### Do I need a real Amiga or a PiStorm?

No. You need a [supported Raspberry Pi](/hardware/models/), an SD card, a monitor, a keyboard and a mouse. See
[what you need](/guides/getting-started/#what-you-need).

### What does it cost?

Nothing. You can download it from [GitHub](https://github.com/simplemusic-repo/Pi4000/releases/latest). Its parts have
[different licences](/credits/).

### How can I support Pi4000?

On [Ko-fi](https://ko-fi.com/benticker) you can give a tip to Ben Ticker, who develops Pi4000. It is up to you, and everything stays free. Reports about
what works on your Pi [help too](/help/troubleshooting/#report-a-problem).

### Are Kickstart, Workbench or games included?

No, they are copyrighted. Pi4000 starts with AROS, a free replacement. For most Amiga software you need
[your own Kickstart ROM](/guides/kickstart/), and there are legal ways to buy one.

### Does it change my Raspberry Pi?

No. Pi4000 is only on the SD card. Put your old card back in, and the Pi starts as before.

### Is this the official site?

It is a community site. Pi4000 itself is developed on [GitHub](https://github.com/simplemusic-repo/Pi4000).

## Which Raspberry Pi

### Which one is best?

- **Pi 4 and 400** can do the most: Bluetooth, many USB controllers, USB sticks and joysticks on the pins.
- **Pi 500** has the fastest processor. It takes one Bluetooth controller at a time and has no CRT effects yet. USB controllers are not tested there yet.
- **Pi 5** is only [an experiment](/hardware/pi-5/) so far.
- **Pi 3A+, 3B, 3B+ and Zero 2 W** are slower and cannot use USB sticks. The Pi 3 models are the only ones with sound on the headphone jack.

The [full list](/hardware/models/) shows what works on each model.

### Does it run on a Pi 5?

On the newer board, "Rev 1.1", since v1.92. This is experimental: one user has it running, also with a USB controller, but many things are not tested yet. The older
board, "Rev 1.0", is not supported. [How to tell them apart](/hardware/pi-5/#which-board-do-you-have)

## Disks, games and network

### Can I use my hard disk images from WinUAE?

Yes. Copy the `.hdf` file into `amiga/hdf` and [choose it as DH0](/guides/disks-and-workbench/#use-one-you-already-have). It may need the
same Kickstart as before.

### Can I use real floppy disks or CDs?

Floppies yes, since v2.00: with a PC floppy drive on a USB adapter you can [read them](/guides/disks-and-workbench/#real-floppy-disks), but not write to
them. This is a beta. CDs only as image files: `.iso`, or `.cue` with `.bin`.

### Will my games run?

Many do, but not all. Some old games run too fast, because Pi4000 is not cycle exact. [What helps](/guides/disks-and-workbench/#games)

### Can I play CD32 games?

Pi4000 does not emulate a CD32. There may be a way with [extra software on the Amiga](/guides/cd-rom/#cd32-games), but nobody has tested
it yet.

### Which controllers can I use?

Many with Bluetooth or USB, among them those for Xbox, PlayStation and Switch. A Pi 500 takes one Bluetooth controller at a time. See
[which ones have been tested](/guides/picture-sound-controllers/#controllers). You can also play with the keyboard.

### Is the menu there in my language?

It speaks English, German, French, Italian and Spanish. Other languages can be added
[with a text file](/reference/keys-and-menus/#menu-language).

### Can I use a network cable?

No, Pi4000 only uses [WLAN](/guides/network/). You do not need a network to use it.

## What the words mean

| Word | Meaning |
| --- | --- |
| ADF | A file with the contents of a floppy disk |
| AGA | The graphics chips of the Amiga 1200 and 4000. ECS is the older generation |
| AROS | A free system that is similar to AmigaOS. Pi4000 starts with it |
| Chip RAM | Memory that the graphics and sound chips can use. The rest is Fast RAM |
| DF0, DH0 | The Amiga's names for its first floppy drive and its first hard disk |
| HDF | A file with the contents of a hard disk |
| Kickstart | The part of AmigaOS that is in a ROM chip in the Amiga. Without it, no Amiga starts |
| PAL, NTSC | The European and the American TV standard, with 50 and 60 pictures a second |
| RTG | A graphics card for the Amiga, for higher resolutions and more colours. Picasso96 is the software for it |
| Shell | The window where you type commands |
| WHDLoad | A program that starts floppy games from the hard disk and makes them run on faster Amigas |
| WLAN | Wi-Fi |
| Workbench | The Amiga's desktop, with its windows and icons. It comes on floppies or a CD |
