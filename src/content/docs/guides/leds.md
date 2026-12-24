---
title: LEDs in your own case
description: Light a power, a drive and a WLAN LED from the Raspberry Pi's pins, and use the Pi 400's own light.
---

Since v1.54, Pi4000 can light three LEDs on the Pi's GPIO pins. This is for people who build a case. On a Pi 400, the
[built-in light](#the-pi-400s-own-light) works without any wiring.

:::note[Confirmed on a Pi 4]
A user has all three LEDs working on a Pi 4 ([issue 30](https://github.com/simplemusic-repo/Pi4000/issues/30)). The Pi 3 and 400
can do it too, but no test with LEDs on their pins is on record. The Pi 500 cannot do it yet.
:::

## What they show

| LED | Lights up |
| --- | --- |
| Power | While the Amiga runs. It dims when a program switches the audio filter off, as on a real Amiga. It goes off once you can switch off safely |
| Drives | Whenever the Amiga uses a hard disk or the CD drive |
| WLAN | While the Pi is connected. It goes out for a moment when data moves |

## The Pi 400's own light

Since v1.58, the green light of the Pi 400 is the Amiga's power light. You do not have to set anything. Its developer tested it on a
Pi 400, but not whether it goes off when you can switch off safely.

To change it, add one of these lines to `amiga/dat/bm-amiga.ini` on the drive **PI4000**, then restart the Pi:

| Line | What the built-in light does |
| --- | --- |
| `led_disk=42` | Shows when the Amiga uses a hard disk or the CD drive |
| `led_power=off` | Pi4000 leaves it alone, so it may stay on |
| `led_power=10` | The same, and an LED of your own on GPIO 10 is the power light |

## Wire them

:::danger
Never connect an LED without a resistor, and leave the 5 V pins alone. You can damage the Pi.
:::

Switch the Pi off and unplug it first. Put a resistor of about 330 Ω to 1 kΩ in line with each LED, and connect it from a GPIO
pin to a ground pin. A pin can only give about 8 mA.

You can use GPIO 2 to 27, except 14 and 15. GPIO 10, 9 and 11 are a good choice: they are side by side, at positions 19, 21 and
23 of the pin header, with ground at 20 and 25.

:::caution[With a joystick adapter]
Adapters for old joysticks use many of the pins, and GPIO 10, 9 and 11 are free of them. Never set an LED to a pin that a
[joystick](/guides/picture-sound-controllers/#joysticks-on-the-pis-pins) uses.
:::

## Switch them on

1. Open `amiga/dat/bm-amiga.ini` on the drive **PI4000** with a text editor.
2. Add the GPIO numbers you used, for example:

   ```ini
   led_power=10
   led_disk=9
   led_wlan=11
   ```

3. Leave out the LEDs you do not have. Save the file and start the Pi.

These are GPIO numbers, not the positions on the pin header.

## Two more settings

| Line | What it does |
| --- | --- |
| `led_active_low=on` | For LEDs wired from 3.3 V to the pin instead of from the pin to ground |
| `led_power_dim=off` | The power LED always stays bright |

## If an LED stays dark

[Make a log](/help/troubleshooting/#make-a-log). It says at the start which LED is on which pin, or why one was left out. The
project's [LED notes](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/LEDS.md) have the details.
