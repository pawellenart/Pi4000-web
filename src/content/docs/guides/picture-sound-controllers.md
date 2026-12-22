---
title: Picture, sound and controllers
description: Smooth scrolling, PAL and NTSC, sound output, controllers and the RTG graphics card in Pi4000.
---

Everything here is in the **F11** menu. Choose **Save** afterwards to keep it.

## Smooth scrolling

If games stutter while scrolling, the monitor probably runs at 60 Hz. A PAL Amiga needs 50 Hz.

Set **F11 → Display → HDMI output** to **720p** or **1080p**, then **Save**. The Pi restarts and sends 50 Hz from then on.

![The Display page, with HDMI output near the bottom](../../../assets/menu-display.png)

- Some PC monitors accept 50 Hz but show it at 60 Hz. Only another monitor or a TV helps then.
- On the Pi 500 this setting has no effect, because its firmware chooses the resolution.

## PAL and NTSC

**F11 → System → Video standard** switches between PAL (50 Hz) and NTSC (60 Hz). With 720p and 1080p this takes effect at
once, and the Amiga resets.

## CRT look

**F11 → Display** has scanlines, a CRT mask, brightness, gamma and a flicker fixer. The CRT effects are not available on
the Pi 500 yet.

## Sound

Choose the output in **F11 → Sound → Sound output**:

| Output | Works on |
| --- | --- |
| HDMI | All models |
| Headphone jack | Pi 3 models that have one |
| USB sound card | Pi 4, Pi 400 and Zero 2 W. The Pi 3 uses the same kernel as the Zero 2 W, but no test is on record. Not tested on the Pi 500 |

The sound card must be a USB Audio Class 1 device, as most USB sticks and small sound cards are. The menu only shows
**USB** once a card is found.

## Controllers

- **Bluetooth:** **F11 → Bluetooth → Search controllers**. Paired ones connect by themselves at the next start. Not
  available on the Pi 500 yet.
- **USB controllers** work on the Pi 3. They have not been tested on the Pi 4 and 400.
- **No controller?** Switch on **F11 → Controller → Keyboard joystick** and use the arrow keys with left Ctrl.
- **Use the menu with a controller** (since v1.50): choose **F11 → Controller → Menu button**, press Enter and then the
  button you want. The stick moves, fire chooses and button 2 goes back. No test on a real Pi is on record yet.

## Graphics card (RTG)

For high resolutions on the Workbench, up to 1920x1080:

1. Install Picasso96 and choose the card **uaegfx**.
2. Choose a `Pi4000:` mode in Prefs/ScreenMode.

This needs a real Kickstart 3.x, not AROS. Remove CyberGraphX first, because Picasso96 does not start next to it. The
Pi 500 has no 8-bit modes yet.
