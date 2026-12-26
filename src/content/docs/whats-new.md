---
title: What's new
description: The changes that matter to you, version by version, since v1.42.
---

This page is a short version. If there is a newer one, you find it under
[latest release](https://github.com/simplemusic-repo/Pi4000/releases/latest). Every small change is in the
[changelog](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/CHANGELOG.md).

To get a new version, see [Updating](/guides/updating/).

## v1.68

- **Music from CDs**, on all models. The audio tracks of a `.cue` with `.bin` are now played, by CD players on the Workbench and by games
  that start them with SCSI commands. Set the volume in **F11 → Sound → CD music**. [More about it](/guides/cd-rom/#music-from-cds)
- **CD32 pad.** A USB or Bluetooth controller can be the seven button pad of the CD32.
  [How to switch it on](/guides/picture-sound-controllers/#cd32-pad)
- **Pseudo stereo**, on all models. It makes the sound less hard left and right, which is nicer with headphones.
  [How to use it](/guides/picture-sound-controllers/#pseudo-stereo)

None of the three has been tested on a real Pi yet, and no CD32 game has been tried.

## v1.67

- **Floppy drive sounds**, on all models. You can hear the head step, the motor turn, and a disk go in or out. They are off at first:
  set **F11 → Sound → Floppy sounds** to 10 to 100%, then **Save**. Not tested on a real Pi yet.
  [More about it](/guides/picture-sound-controllers/#floppy-drive-sounds)

## v1.66

- **Chip RAM speed from the Shell.** The command `CPUSpeed` now also switches the Chip RAM speed. With it, the demo 9 Fingers ran
  without picture errors on a Pi 400. Copy `CPUSpeed` to `C:` again after the update.
  [How to use it](/guides/disks-and-workbench/#cpu-speed-for-one-game)

## v1.65

- **`CPUSpeed` waits until the new speed applies.** Before, the next program in a script could still start at the old speed. Tested on a
  Pi 400.

## v1.64

- **Display settings stay saved.** If your Amiga starts straight into a graphics card (RTG) screen, the settings in **F11 → Display** and
  the volume went back to their defaults at every start. Set and save them once more after the update. The user who reported it
  confirmed the fix ([issue 44](https://github.com/simplemusic-repo/Pi4000/issues/44)).
- **USB on the Compute Module 4.** Keyboards and all other USB devices did nothing there. A user confirmed that a keyboard now works.
  [What you need](/hardware/models/#compute-module-4)
- **More in the log.** It shows where a copy over the network has to wait. The network itself is not faster.

## v1.63

- **The CD drive works again**, on all models. From v1.57 to v1.62, `CD0:` said "no disk present" with every image. If you use CD images,
  update. The fix was tested on a PC, but not on a real Pi yet ([issue 43](https://github.com/simplemusic-repo/Pi4000/issues/43)).
- **WLAN connects at the first try after a quick restart.** Pi4000 now signs off from your router before it restarts or switches off.
  Tested on a Pi 500 with one router.

## v1.62

- **Faster copying to hard disk images** on the Pi 4, 400 and 500. Some copy programs write in very small pieces, and Pi4000 now
  collects these. Switch off with **F11 → Power off**: if you pull the power while the Amiga is writing, up to 64 KB can be lost
  ([issue 36](https://github.com/simplemusic-repo/Pi4000/issues/36)).
- **A quicker network on the Amiga**, on all models. The Amiga now hears at once when data comes in, which should make copies to a
  network drive faster ([issue 39](https://github.com/simplemusic-repo/Pi4000/issues/39)).

On a user's Pi 4, copying to a hard disk image went from about 0.4 to 1.3 MB/s. Copying to a network drive got only a little faster.

## v1.61

- **USB controllers on the Pi 4 and 400.** The receiver for wireless Xbox 360 controllers and some simple USB joysticks and gamepads now
  work. Three devices passed the test on a Pi 400. [Which ones work](/guides/picture-sound-controllers/#usb-controllers)
- **Simple joystick adapters on the Pi 3 and Zero 2 W.** Adapters with purely digital directions, such as those made with an Arduino,
  should now work there too. Not tested on these models yet.

## v1.60

- **Safer writing to hard disk images.** Copying files to an `.hdf` could stop the drive with "Software Failure, DH0", mostly with a
  very big file on the disk. This could happen on all models. If you use hard disk images, update. The fix was tested on a Pi 500
  with Kickstart 3.1, but not on a Pi 3 or 4 yet.

## v1.59

- **Clean music in AmigaVision.** An NTSC screen on a PAL Amiga now runs at full speed on the Pi 4, 400 and 500. A user
  confirmed it on a Pi 400 ([issue 27](https://github.com/simplemusic-repo/Pi4000/issues/27)).
- **WLAN after a quick restart.** Pi4000 keeps trying the saved network by itself, even if the password seemed wrong. The user who
  reported the problem has not confirmed it yet. [What to do](/guides/network/#if-it-does-not-work)
- **The temperature stays on the screen.** **Save** now keeps **F11 → Display → Monitor**, and an Amiga reset no longer switches
  it off.
- **More in the log.** It shows how fast the drives and WLAN are, to find out why some copies are slow.
  [Make a log](/help/troubleshooting/#make-a-log)

## v1.58

- **The Pi 400's own light** is now the Amiga's power light, or its drive light if you prefer. Tested on a Pi 400.
  [How to change it](/guides/leds/#the-pi-400s-own-light)
- **Lionheart** looks better: bands of the picture flash less. They are not gone completely.

## v1.57

- **USB sticks.** On the Pi 4, 400 and 500, a FAT32 or exFAT stick shows up on the Workbench as a drive. You can copy from it,
  but not to it yet. It worked on a Pi 4 and a Pi 500. [How to use one](/guides/disks-and-workbench/#usb-sticks)
- **Old joysticks on the Pi's pins.** On the Pi 4 and 400, one or two Commodore or Atari joysticks work through an adapter made
  for BMC64. Partly tested. [How to switch them on](/guides/picture-sound-controllers/#joysticks-on-the-pis-pins)
- **Plug in USB devices at any time.** On the Pi 4, 400 and 500, also behind a hub. Before, some were only found after a
  restart. A mouse passed the test on a Pi 500. Not tested with a hub yet.
- **Updates bring all Amiga tools.** If you skipped a version, you now still get tools such as `WaitNet`.
  [How to update](/guides/updating/)
- **Other example pins for LEDs**, which do not clash with joystick adapters. [LEDs in your own case](/guides/leds/)

## v1.56

- **NTSC screens on a PAL Amiga.** With AmigaVision, for example, the Amiga ran at only 84% of its speed and the sound over
  HDMI crackled. This was the first part of the fix. AmigaVision's menu needed v1.59 as well
  ([issue 27](https://github.com/simplemusic-repo/Pi4000/issues/27)).

## v1.55

- **Faster WLAN.** Copies to the network share run about four times as fast, and downloads from the file page about three times.
  Measured on a Pi 500.
- **Changing WLAN networks** works again without switching WLAN off and on.
- **No false "Wrong password?"** right after the start: Pi4000 tries again by itself.
- **Raspberry Pi 500.** WLAN is no longer a beta. [What was tested](/hardware/pi-500/#wlan)

## v1.54

- **LEDs in your own case.** A power, a drive and a WLAN LED on the Pi's pins, on the Pi 3, 4 and 400. A user
  confirmed them on a Pi 4. [How to set them up](/guides/leds/)
- **WaitNet.** This Shell command waits until WLAN is connected, so that a network drive is not mounted too early. A user
  confirmed it on a Pi 4. [How to use it](/guides/network/#mount-a-network-drive-at-the-start)

## v1.53

- **Chip RAM speed.** You can choose the A4000's real 7 MHz, or Fast.
  [What it does](/guides/disks-and-workbench/#slow-programs-on-the-workbench)
- **Many resets no longer use up memory.** Before, after many Amiga resets no floppy could be inserted any more. This was fixed
  on all models.

## v1.52

- **CPUSpeed.** This Shell command slows down a single WHDLoad game, while the Workbench stays at full speed. Tested on a
  Pi 400 since. [How to use it](/guides/disks-and-workbench/#cpu-speed-for-one-game)

## v1.51

- **AmigaVision and similar disks.** They stopped with "No disk present in device DH0". A user confirmed that AmigaVision now
  starts.
- **Raspberry Pi 500.** It is no longer experimental, starts about 3.5 seconds faster, and has WLAN as a beta.

## v1.50

- **The F11 menu by controller.** Choose a button that opens it, under **F11 → Controller → Menu button**.
- **Network share on the Mac.** Files no longer appear and disappear in the Finder.
- **The menu is never cut off**, also when a game uses only a small picture.

## v1.49

- **Pi 400 with a grey screen.** Some of them showed only the background colour. This is fixed.
- **Bigger hard disks.** New hard disk files of 1 GiB or more can be used in full with Kickstart 3.1.
- **The right Kickstart.** If two ROMs had almost the same name, the wrong one could start.

## v1.48

- **CD0 automatic.** The CD drive is there without installing anything on the Amiga. Not tested on a real Pi yet.
  [How to use it](/guides/cd-rom/#the-simplest-way)

## v1.47

- **The Amiga's own address** in your home network, so that other devices can reach it. Only partly proven.
  [How to use it](/guides/network/#let-other-devices-reach-the-amiga)
- **The clock works again** with `SetClock` and at the start.

## v1.46

- **Update file.** From here on you can update without writing the whole card.

## v1.45

- **Faster sprites**, and screenshots of large Picasso96 screens.

## v1.44

- **Raspberry Pi 500.** The normal image now also starts on it.
- **Kickstart 3.1 of the A4000** starts. Before, the screen stayed black.
- **State of the Art**, the demo by Spaceballs, is drawn correctly.
- **Right Ctrl as the right Amiga key**, for keyboards such as the Pi 400's.

## v1.43

- **Network for the Amiga.** Surf, use FTP and mail from the Amiga over the Pi's WLAN.
  [How to set it up](/guides/network/#take-the-amiga-online)

## v1.42

- **A CD-ROM drive** for `.iso` and `.cue` with `.bin`. [How to use it](/guides/cd-rom/)
