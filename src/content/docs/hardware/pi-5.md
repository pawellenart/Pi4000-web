---
title: Raspberry Pi 5 (experimental)
description: Pi4000 on the newer Raspberry Pi 5. Which board you need, what is known to work, and what is missing.
head:
  - tag: title
    content: "Amiga on the Raspberry Pi 5 (experimental) | Pi4000"
---

Since v1.92, Pi4000 also starts on a Raspberry Pi 5. This is **experimental**, and only for the newer board, "Rev 1.1".

:::caution[Hardly tested yet]
So far, one user has it running on their Pi 5, with v1.94 and v2.00 ([issue 68](https://github.com/simplemusic-repo/Pi4000/issues/68)). It may not start on yours. For everyday use, take one of the other
[supported models](/hardware/models/).
:::

## Which board do you have?

| Board | Chip | Pi4000 |
| --- | --- | --- |
| Rev 1.1 | BCM2712 D0 | Experimental, since v1.92 |
| Rev 1.0 | BCM2712 C1 | Not supported |

- **1 GB and 16 GB:** always the newer board.
- **2, 4 and 8 GB:** it depends on when the board was made. Start Raspberry Pi OS from another card and type this in a terminal:

```
cat /proc/device-tree/model
```

On an older board, Pi4000 should say on the screen that it does not run there, and the green LED flashes in groups of seven.

## Try it

1. Write the [full image](/guides/getting-started/#1-write-the-card), v1.92 or newer. The update file is not enough the first time.
2. Connect the monitor to the HDMI socket next to the power socket. Pi4000 does not use the other one.
3. Go on as in [Getting started](/guides/getting-started/#2-start-it-for-the-first-time).

## What to expect

The Pi 5 uses the same kernel as the [Pi 500](/hardware/pi-500/), so the same things should work.

| | |
| --- | --- |
| Start, picture, keyboard, mouse and F11 menu | Work for one user |
| USB controllers | Since v1.96. A GameSir pad works for one user |
| RTG (Picasso96) | Works for one user. One game stayed grey with v2.00. Screens with 256 colours came with v2.01, but are not tested here yet |
| Sound over HDMI, WLAN, USB sticks, real floppy drives | Not tested yet |
| Bluetooth controllers | Since v1.93, one at a time. Not tested yet |
| Fan in the Pi 5's own socket | Should start at 60 °C and stop below 50 °C, always at full speed. Not tested yet |

## What is missing

- A second Bluetooth controller
- CRT effects
- [LEDs in your own case](/guides/leds/) and [joysticks on the Pi's pins](/guides/picture-sound-controllers/#joysticks-on-the-pis-pins)
- [Quick start](/guides/getting-started/#later-starts-are-quicker)
- The **HDMI output** setting has no effect, because the firmware chooses the resolution. **HDMI lockstep** is not there either

## Help with testing

Do you have a Pi 5? A report helps, whether it works or not. [Make a log](/help/troubleshooting/#make-a-log), then open an
[issue on GitHub](https://github.com/simplemusic-repo/Pi4000/issues). Without a picture, a photo of the screen or how the green LED flashes helps
just as much.
