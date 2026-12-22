---
title: Supported models
description: Which Raspberry Pi models run Pi4000, and what works on each.
---

One image fits all supported models and picks the right kernel by itself.

| | Pi 3A+, 3B, 3B+, Zero 2 W | Pi 4, 400 | Pi 500 |
| --- | --- | --- | --- |
| State | Supported | Supported | [Supported](/hardware/pi-500/) |
| HDMI picture and sound | Yes | Yes | Yes |
| Headphone jack | Models that have one | No | No jack |
| USB sound card | Zero 2 W: yes. Others: not tested | Yes | Not tested |
| USB keyboard and mouse | Yes | Yes | Yes |
| USB controllers | Yes | Not tested | Not tested |
| Bluetooth controllers | Yes | Yes | Not yet |
| WLAN | Yes | Yes | [Beta](/hardware/pi-500/#wlan) |
| CRT effects | Yes | Yes | Not yet |
| RTG graphics | 8, 16 and 32 bit | 8, 16 and 32 bit | 16 and 32 bit |

## Good to know

- **Pi 4, 400 and 500:** only one of the two HDMI sockets is used. If there is no picture, try the other one.
- **Pi 4 and 400:** a device plugged in later behind a USB hub is only found after a restart.
- **Pi 3B:** WLAN uses the 2.4 GHz band only.
- **Zero 2 W:** it can also drive an old TV over composite. See the
  [notes](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/ZERO2W-COMPOSITE-USB-AUDIO.md).

## Raspberry Pi 5

The Pi 5 is not yet supported. The current image does not start on it.
