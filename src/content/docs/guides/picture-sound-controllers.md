---
title: Picture, sound and controllers
description: Smooth scrolling, PAL and NTSC, sound output, controllers and the RTG graphics card in Pi4000.
head:
  - tag: title
    content: "Amiga picture, sound and controllers | Pi4000"
---

Almost everything here is in the **F11** menu. Choose **Save** afterwards to keep it.

## Smooth scrolling

If games stutter while scrolling, the monitor probably runs at 60 Hz. A PAL Amiga needs 50 Hz.

Set **F11 → Display → HDMI output** to **720p** or **1080p**, then **Save**. The Pi restarts and sends 50 Hz from then on.

![The Display page, with HDMI output near the bottom](../../../assets/menu-display.png)

- Some PC monitors accept 50 Hz but show it at 60 Hz. Only another monitor or a TV helps then.
- On the Pi 500 and 5 this setting has no effect, because their firmware chooses the resolution.

### The small hitch every 12 seconds

A PAL Amiga makes 49.92 pictures a second, but HDMI shows 50. So about every 12 seconds, one picture is shown twice and scrolling hitches for
a moment. Since v1.75 you can remove this with **F11 → Display → Smooth scrolling**. Choose **Save** to keep it.

| Setting | What happens |
| --- | --- |
| **Off** | The hitch stays. This is how a new card is set |
| **On** | The Amiga follows your display and runs a tiny bit faster: 0.16% with PAL, 0.3% with NTSC. The best choice for most |
| **HDMI lockstep** | Since v1.81, not on the Pi 500 and 5. The Amiga keeps its exact speed, and the display follows it. Some monitors go black for a moment now and then. If yours does, choose **On** |

It needs PAL at 50 Hz or NTSC at 60 Hz, and may take up to a minute to settle.

:::note[Tested on a Pi 3B+ and a Pi 400]
**On** worked on both ([issue 51](https://github.com/simplemusic-repo/Pi4000/issues/51)). **HDMI lockstep** has not been tested on a real Pi yet.
:::

**No picture with HDMI lockstep?** Put the card into your PC, open `amiga/dat/bm-amiga.ini` on the drive **PI4000**, and set
`smoothscroll=off`.

## PAL and NTSC

**F11 → System → Video standard** switches between PAL (50 Hz) and NTSC (60 Hz). With 720p and 1080p this takes effect at
once, and the Amiga resets.

Some programs, such as AmigaVision, show an NTSC screen while the setting is PAL. The HDMI picture then stays at 50 Hz and leaves
some pictures out, but the Amiga runs at full speed. This needs v1.59 or newer.

## CRT look

**F11 → Display** has scanlines, a CRT mask, brightness, gamma and a flicker fixer. The CRT effects are not available on
the Pi 500 and 5 yet. Before v2.01, the flicker fixer was off on a new card until you saved these settings once.

## Sound

Choose the output in **F11 → Sound → Sound output**:

| Output | Works on |
| --- | --- |
| HDMI | All models |
| Headphone jack | Pi 3A+, 3B and 3B+ |
| USB sound card | Pi 4, Pi 400 and Zero 2 W. Not tested on the Pi 3, 500 and 5 yet |

:::note[No sound over HDMI on a Pi 3?]
A Pi 3A+, 3B or 3B+ is set to the headphone jack at first, and HDMI is then silent. Set **Sound output** to **HDMI**, then
choose **Save**.
:::

The sound card must be a USB Audio Class 1 device, as most USB sticks and small sound cards are. The menu only shows
**USB** once a card is found.

### AHI sound over HDMI

Some Amiga programs, mostly music players, use the sound system AHI. Since v1.96 they can play over HDMI in 16 or 24 bits, which sounds better
than the Amiga's own 8 bits. This was tested on a Pi 400, but not on other models yet. The headphone jack and USB sound cards stay silent.

1. Install [AHI 6](https://aminet.net/package/driver/audio/m68k-amigaos-ahiusr) on the Amiga. With AHI 4 it does not work.
2. Press **F11 → Drives**, set a free drive such as DH1 to `[tools]`, then **Save**.
3. In a Shell, type `CD tools:ahi` and then `Execute Install`. Restart the Amiga.
4. In Prefs/AHI, choose `AGA-STORM HDMI:HiFi 24 bit stereo++` at 48000 Hz for **Unit 0** and **Music unit**, then save there.

To go back, choose a Paula mode in Prefs/AHI. For systems such as Coffin R65, see
[Systems made for UAE](/guides/disks-and-workbench/#systems-made-for-uae).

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

- **Bluetooth:** [pair it](#bluetooth-controllers) once. The Pi 500 and 5 take one controller at a time.
- **USB:** plug it in. On the Pi 4, 400, 500 and 5, [many types](#usb-controllers) should work.
- **No controller?** Switch on **F11 → Controller → Keyboard joystick** and use the arrow keys
  with Ctrl. With **Arrows+Ctrl+Alt** (since v1.79), Alt is the second fire button, for games that jump with it.
- **Use the menu with a controller** (since v1.50): choose **F11 → CD32 pad → Menu button**, press Enter and then the
  button you want. Before v1.76 it was in **F11 → Controller**. The stick moves, fire chooses and button 2 goes back. Tested on a Pi 500 only.

### Bluetooth controllers

This works on the Pi 3, Zero 2 W, 4 and 400, and since v1.93 on the Pi 500. On the [Pi 5](/hardware/pi-5/) it is not tested yet.

1. Put the controller into pairing mode:
   - **Xbox:** hold the small button at the top until the Xbox button blinks fast.
   - **PlayStation 4:** hold Share and PS.
   - **Switch Pro:** hold the small button at the top.
2. Press **F11 → Bluetooth → Search controllers** and wait about 15 seconds.
3. Choose your controller and press **Enter**. From now on it connects by itself when you switch it on.

| Controller | State |
| --- | --- |
| PlayStation 4 | Works. Use v1.91 or newer, see below |
| Switch Pro | Works. Some copies of it paired, but their buttons did nothing. v1.99 tries to fix this. Not tested yet |
| 8BitDo SN30 Pro | Works in all its modes since v1.80, confirmed on a Pi 400. You may have to pair it once for each mode |
| Xbox Series X and S, newer Xbox One, others with Bluetooth LE | Since v1.87. An Xbox One controller (model 1708) and one for the Xbox Series (model 1914) work on a Pi 4. Others are not tested yet |
| Older Xbox One with Bluetooth, and many others | Should work since v1.80. Not tested yet |
| The first Xbox One, before 2016 | Has no Bluetooth. Use a cable |

- **On a Pi 500 or 5, only one controller works at a time.** To change over, switch the first one off and wait up to half a minute. A PlayStation 4 type
  controller was tested on a Pi 500, but no other type yet.
- **The Xbox button keeps blinking, or no button works?** This happens if you paired the controller with v1.85 or v1.86. Update, choose
  **F11 → Bluetooth → Paired** to forget all controllers, and pair it again.
- **The buttons go dead during a game, or a paired controller connects but only blinks?** [Update](/guides/updating/) to v1.91 or newer. The
  fixes worked with one PlayStation 4 type controller in a test version on a Pi 500. They are not tested on other models yet.
- **PlayStation 4, before v1.90:** after about 17 minutes, a damaged signal could press a button that nobody pressed. The fix ran for 44
  minutes in a test version on a Pi 500. It is not tested on other models yet.
- **An Xbox controller is found, but does not pair?** [Update](/guides/updating/) to v1.97 or newer. A 2.4 GHz WLAN got in its way before. Tested
  on a Pi 4 only.
- **Switch Bluetooth off** in the first row of **F11 → Bluetooth** (since v1.98). Your controllers stay paired. Not tested on a real Pi yet.
- **Forgotten controllers** stay away since v1.83, until you search for them again.

### USB controllers

The Pi 4 and 400 know many types since v1.72, and the Pi 500 and 5 the same ones since v1.96. You can plug them in at any time. On a Pi 500, none
has been tested yet.

| Controller | State |
| --- | --- |
| Wireless Xbox 360 controller | Works with Microsoft's own USB receiver, confirmed on a Pi 400. Only the first controller paired with it is used |
| Logitech F310 | Works on a Pi 4 with the switch on its back at **D**. **X** is not tested yet |
| Simple USB joysticks, gamepads and adapters, also with two sockets | An Arduino adapter worked on a Pi 400, and SNES-style pads by DragonRise since v2.01. Most others are not tested yet |
| Wired Xbox 360 controllers and similar ones, such as 8BitDo, GameSir and Logitech | A GameSir pad works on a Pi 5, and an Arduino adapter that acts like one on a Pi 400. Others are not tested yet |
| Xbox One and Series, the first Xbox, PlayStation 3, 4 and 5, Switch Pro, all with a cable | Not tested yet |

On a Pi 3, simple USB controllers work. Xbox controllers with a cable give only directions and fire there.

- **The first controller** is in port 2, which most games use. Change the port and the buttons in **F11 → Controller**.
- **Use either a USB or a Bluetooth controller**, not both at once: they go to the same port.
- **Nothing happens?** If the controller has several modes, try the others. If **F11 → Controller** then still says **not supported**, please
  [report](/help/troubleshooting/#report-a-problem) the number shown there, with a log. Reports about controllers that work help too.

### Set up the buttons of your controller

Every controller numbers its buttons in its own way. Since v1.70 you can tell Pi4000 which one is which. Then all of them reach the Amiga, not
only fire and fire 2.

1. Press **F11 → CD32 pad**. Leave the row **CD32 pad** at **Off**.
2. Press any button on the controller.
3. Choose **Assign all**, press **Enter**, and press each button that the menu asks for. If your controller does not have it, press **Enter** on the
   keyboard.
4. Choose **Save**.

What the buttons do for the Amiga:

| Button | The Amiga gets |
| --- | --- |
| Square, Triangle, L1, R1, Start | The other five buttons of a CD32 pad, for programs that know one |
| L2, R2, Select, Home | The keys (, ), / and * of the number pad |

You choose fire, fire 2, jump and autofire in **F11 → Controller**. **Remove setup** goes back. Pi4000 keeps up to four types of controllers. This has
not been tested on a real Pi yet.

### A setup for each kind of game

Since v1.76 you can save your settings under a name, for example one with autofire for shooters and one without for racing games.

1. Set the buttons in **F11 → Controller**.
2. Choose **Save setup as**, type a name and press **Enter**. There is room for eight.
3. Change between them with Left and Right in the row **My setup**.

To change a setup, save it again under the same name. **Delete my setup** removes the one shown in **My setup**.

Choose **Save** if the next start should use the same one. **Set to default** goes back to the buttons of a new card. This has not been tested on a
real Pi yet.

### CD32 pad

Since v1.68, your controller can be the seven button pad of the CD32. Games that know this pad then get all its buttons. Other games see
a normal joystick with two buttons.

Set **F11 → CD32 pad → CD32 pad** to **On**, then **Save**. Before v1.72 it was in **F11 → Controller**. The buttons then lie as on the real pad, and
your own settings for them rest until you switch it off:

| Your controller | CD32 pad |
| --- | --- |
| Cross or A | Red (fire) |
| Circle or B | Blue |
| Square or X | Green |
| Triangle or Y | Yellow |
| L1, R1 | The two shoulder buttons |
| Start | Play/Pause |

It works with USB and Bluetooth controllers. It has not been tested on a real Pi or with a CD32 game yet. Such games
also need [extra software on the Amiga](/guides/cd-rom/#cd32-games).

## Keyboards

Nearly every USB keyboard works. These need a newer version:

| Keyboard | State |
| --- | --- |
| 8BitDo mechanical keyboards | Work over their wireless receiver since v2.03, confirmed on a Pi 4 |
| A real Amiga keyboard on an adapter made with an Arduino Leonardo or Pro Micro | Should work since v1.97. Not tested yet |

**No F11 and F12?** Ctrl + Esc opens the menu, and Ctrl + Tab the floppies.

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

This needs a real Kickstart 3.x, not AROS. Remove CyberGraphX first, because Picasso96 does not start next to it.
On a Pi 500, modes with 256 colours (8 bit) need v2.01 or newer. They are not tested on a Pi 5 yet.

### 3D programs

Programs that use `ogles3.library` or PiStorm3D can draw with the 3D unit of the Pi 4 and 400. Since v1.73 this also works on the full screen:
choose a mode with **32bit BGRA** for the Workbench. It was tested on a Pi 400. The two libraries are not part of Pi4000, so get them from their authors.

**Are red and blue swapped in a program?** Try a **32bit BGRA** mode too. It helped with the browser Amelinium on a Pi 4.
