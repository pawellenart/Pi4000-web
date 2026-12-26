---
title: Picture, sound and controllers
description: Smooth scrolling, PAL and NTSC, sound output, controllers and the RTG graphics card in Pi4000.
---

Almost everything here is in the **F11** menu. Choose **Save** afterwards to keep it.

## Smooth scrolling

If games stutter while scrolling, the monitor probably runs at 60 Hz. A PAL Amiga needs 50 Hz.

Set **F11 → Display → HDMI output** to **720p** or **1080p**, then **Save**. The Pi restarts and sends 50 Hz from then on.

![The Display page, with HDMI output near the bottom](../../../assets/menu-display.png)

- Some PC monitors accept 50 Hz but show it at 60 Hz. Only another monitor or a TV helps then.
- On the Pi 500 this setting has no effect, because its firmware chooses the resolution.

## PAL and NTSC

**F11 → System → Video standard** switches between PAL (50 Hz) and NTSC (60 Hz). With 720p and 1080p this takes effect at
once, and the Amiga resets.

Some programs, such as AmigaVision, show an NTSC screen while the setting is PAL. The HDMI picture then stays at 50 Hz and leaves
some pictures out, but the Amiga runs at full speed. This needs v1.59 or newer.

## CRT look

**F11 → Display** has scanlines, a CRT mask, brightness, gamma and a flicker fixer. The CRT effects are not available on
the Pi 500 yet.

## Sound

Choose the output in **F11 → Sound → Sound output**:

| Output | Works on |
| --- | --- |
| HDMI | All models |
| Headphone jack | Pi 3A+, 3B and 3B+ |
| USB sound card | Pi 4, Pi 400 and Zero 2 W. Not tested on the Pi 3 and Pi 500 yet |

:::note[No sound over HDMI on a Pi 3?]
A Pi 3A+, 3B or 3B+ is set to the headphone jack at first, and HDMI is then silent. Set **Sound output** to **HDMI**, then
choose **Save**.
:::

The sound card must be a USB Audio Class 1 device, as most USB sticks and small sound cards are. The menu only shows
**USB** once a card is found.

### Floppy drive sounds

Since v1.67 you can hear the floppy drives: the head steps, the motor turns, and a disk goes in or out. Set **F11 → Sound → Floppy sounds**
to 10 to 100%, then **Save**. 0% is off, as on a new card.

As on a real Amiga, DF0 also clicks when it is empty. The sounds are based on a recording of a real Amiga 600. They should work on every
output and model, but have not been tested on a real Pi yet.

### Pseudo stereo

An Amiga plays two channels only on the left and two only on the right. With headphones this can be tiring. Since v1.68, each side can also
get some of the other one, a moment later.

Set **F11 → Sound → Pseudo stereo** to 10 to 100%, then **Save**. **Stereo delay** sets how much later, from 1 to 23 ms. It works best
with **Stereo** at **Amiga (100%)**. It is off on a new card, and has not been tested on a real Pi yet.

## Controllers

- **Bluetooth:** **F11 → Bluetooth → Search controllers**. Paired ones connect by themselves at the next start. Not
  available on the Pi 500 yet.
- **USB:** plug it in. This works on the Pi 3, and since v1.61 with [some controllers](#usb-controllers) on the Pi 4 and 400. Not
  available on the Pi 500 yet.
- **No controller?** Switch on **F11 → Controller → Keyboard joystick** and use the arrow keys with left Ctrl.
- **Use the menu with a controller** (since v1.50): choose **F11 → Controller → Menu button**, press Enter and then the
  button you want. The stick moves, fire chooses and button 2 goes back. Not tested on a real Pi yet.

### USB controllers

The Pi 4 and 400 know these three kinds since v1.61. You can plug them in at any time.

| Controller | Good to know |
| --- | --- |
| Wireless Xbox 360 controller | Needs Microsoft's own USB receiver. Only the first controller paired with it is used |
| Wired Xbox 360 type | Also adapters that act like one |
| Simple USB joysticks and gamepads | Many should work, but not all |

:::note[Tested on a Pi 400]
Three devices worked, one at a time: a wireless Xbox 360 controller with Microsoft's receiver, and two Arduino joystick adapters, one
of each other kind. A real wired Xbox 360 controller, two controllers at once, a hub and a Pi 4 are not tested yet.
:::

- **The first controller** is in port 2, which most games use. Change the port and the buttons in **F11 → Controller**.
- **Use either a USB or a Bluetooth controller**, not both at once: they go to the same port.
- **Nothing happens?** Send [a log](/help/troubleshooting/#make-a-log), so that the project can see what kind it is.

### CD32 pad

Since v1.68, your controller can be the seven button pad of the CD32. Games that know this pad then get all its buttons. Other games see
a normal joystick with two buttons.

Set **F11 → Controller → CD32 pad** to **On**, then **Save**. Red is **Fire** and blue is **Fire 2**. The other five buttons get rows of
their own below it. If a row says **in use**, that button already does something else.

It works with USB and Bluetooth controllers, so not on a Pi 500 yet. It has not been tested on a real Pi or with a CD32 game yet. Such games
also need [extra software on the Amiga](/guides/cd-rom/#cd32-games).

## Joysticks on the Pi's pins

Since v1.57, the Pi 4 and 400 can read one or two old Commodore or Atari joysticks with a 9-pin plug from the Pi's GPIO pins.
Adapters made for BMC64 (its "GPIO Config 1") fit.

:::note[Partly tested]
The joysticks worked on a Pi 400, in two-player games too. The setting that switches them on was tested on a PC only. Not tested on a
Pi 4 yet.
:::

:::danger
Switch the Pi off and unplug it before you connect anything. Never put 5 V on these pins, and never set an
[LED](/guides/leds/) to a pin that a joystick uses. You can damage the Pi.
:::

1. Open `amiga/dat/bm-amiga.ini` on the drive **PI4000** with a text editor.
2. Add the line `gpiojoy=1` for one joystick, or `gpiojoy=2` for two.
3. Save the file and start the Pi.

- **The first joystick** is in port 2, which most games use.
- **The second one** shares port 1 with the mouse. Move the stick and it takes over. Let go of it and move the mouse, and the
  mouse is back.
- **USB and Bluetooth controllers** do nothing on a port that has such a joystick. With two joysticks they are not used at all.

The pins and the wiring are in the project's
[joystick notes](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/GPIO_ATARI.md).

## Graphics card (RTG)

For high resolutions on the Workbench, up to 1920x1080:

1. Install Picasso96 and choose the card **uaegfx**.
2. Choose a `Pi4000:` mode in Prefs/ScreenMode.

This needs a real Kickstart 3.x, not AROS. Remove CyberGraphX first, because Picasso96 does not start next to it. The
Pi 500 has no 8-bit modes yet.
