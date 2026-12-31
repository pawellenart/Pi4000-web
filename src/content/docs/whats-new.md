---
title: What's new
description: The changes that matter to you, version by version, since v1.42.
---

This page is a short version. If there is a newer one, you find it under
[latest release](https://github.com/simplemusic-repo/Pi4000/releases/latest). Every small change is in the
[changelog](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/CHANGELOG.md).

To get a new version, see [Updating](/guides/updating/).

## v2.03

- **Up to 16 hard disks**, DH0 to DH15. DH4 and the ones after it appear in **F11 → Drives** as soon as the one before is in use. A set with
  twelve ran on a user's Pi 400. A few details changed after that, and those were tested on a PC only.
- **8BitDo's mechanical keyboards** work over their wireless receiver. A user confirmed it on a Pi 4 ([issue 82](https://github.com/simplemusic-repo/Pi4000/issues/82)).
- **Game launchers made for UAE** can set the CPU speed for each game. [How to switch it on](/guides/disks-and-workbench/#systems-made-for-uae)

## v2.02

- **The menu in French, Italian and Spanish.** Choose it in **F11 → Menu → Language**. You can also
  [add a language of your own](/reference/keys-and-menus/#menu-language). Tested on a PC only.
- **Sound in systems made for UAE**, such as Coffin R65, without installing anything. A test version ran on a user's Pi 400.
  [How to switch it on](/guides/disks-and-workbench/#systems-made-for-uae)

## v2.01

- **256 colours on the Pi 500.** Picasso96 screens with 8 bits stayed grey before. Tested on a Pi 500. After you quit Duke Nukem 3D, the Amiga
  can stand still. Not tested on a Pi 5 yet.
- **[Real floppy disks](/guides/disks-and-workbench/#real-floppy-disks) on the Pi 3 and Zero 2 W**, too. Tested on a Zero 2 W.
- **F12 lists all floppies of a folder**, up to 8192. Before, the list ended after 256. A letter now jumps to the next name that starts with it.
- **Cheap USB pads in the style of the SNES**, by DragonRise: left and right work now. The user who fixed it tested it on a Pi 400.
- **The flicker fixer is really on** when the menu says so. On a new card it was off until you saved the display settings once.
- **An SD card that stops answering** gets its power switched off and on, on the Pi 4 and 400. This helped with a user's card, but it takes about
  a minute ([issue 62](https://github.com/simplemusic-repo/Pi4000/issues/62)).

## v2.00

- **Real floppy disks**, as a beta: read them from a PC floppy drive on a USB adapter, a Greaseweazle or a DrawBridge.
  [What you need](/guides/disks-and-workbench/#real-floppy-disks)
- **Long file names:** names of disk images can now have 95 characters instead of 63.
- **An LED for the floppy drives** in your own case. [How to set it](/guides/leds/#switch-them-on). Not tested with a real LED yet.

## v1.99

- **Picasso96 stays quick when the CPU is slowed down.** Before, with a setting such as 68020 14 MHz, you could watch windows build up from top to
  bottom. Not tested on a real Pi yet.
- **FTP programs that use "active" mode** get their lists and files, such as the one in Directory Opus. A user confirmed it on a Pi 3A+
  ([issue 71](https://github.com/simplemusic-repo/Pi4000/issues/71)).
- **Copies of the Switch Pro Controller** that paired, but whose buttons did nothing, may work now. Not tested with such a controller yet.
- **Replacing a folder on the network share from a Mac** should work at the first try. Not tested with a Mac yet.

## v1.98

- **The search for WLAN networks works on a new card.** Before, it could say "No network found" at once. A user confirmed the fix on a
  Pi 3B+ ([issue 73](https://github.com/simplemusic-repo/Pi4000/issues/73)).
- **Bluetooth has a switch** in **F11 → Bluetooth**. Your paired controllers stay paired. Not tested on a real Pi yet.
- **Big game collections:** no more "not enough memory" with thousands of files in a folder drive. A user confirmed it with GamesMenu on a
  Pi 3B+ ([issue 65](https://github.com/simplemusic-repo/Pi4000/issues/65)).

## v1.97

- **Xbox controllers pair while WLAN is on** at 2.4 GHz. A user tested it on a Pi 4 with two of them. Not tested on other models yet.
- **More USB keyboards**, such as adapters for real Amiga keyboards made with an Arduino. Not tested with a real one yet.
- **A busy SD card** gets more time. The screen then says "SD card is busy, please wait".

## v1.96

- **USB controllers on the Pi 500 and 5**, two at once. A user's GameSir pad works on a Pi 5 ([issue 68](https://github.com/simplemusic-repo/Pi4000/issues/68)). Not
  tested on a Pi 500 yet.
- **AHI sound over HDMI**, in 16 or 24 bits. Tested on a Pi 400. [How to set it up](/guides/picture-sound-controllers/#ahi-sound-over-hdmi)
- **Compatibility**, a switch for software that looks for UAE. It was called "Fake identity" until v2.02.
- **Four floppies at once** no longer take the memory that WLAN and the hard disk need. Tested on a Pi 500.

## v1.95

- **Long copies from the network share** no longer stop on a user's Pi 3 ([issue 61](https://github.com/simplemusic-repo/Pi4000/issues/61)).
- **Faster copying from the network to the SD card** on the Pi 4, 400, 500 and 5. Not measured on a real Pi yet.
- **Trouble with the SD card is shown** in a line at the bottom of the screen.
- **Version before** is no longer in the menu. You can still [go back by hand](/guides/updating/#from-the-menu).

## v1.94

- **Update from the menu.** **F11 → System → Pi4000 update** looks for a newer version, shows what is new and installs it over WLAN. To get
  v1.94 itself, you still copy the files by hand. [How to update](/guides/updating/#from-the-menu). The project tested it on a Pi 400. Not
  tested on other models yet.
- **Log switch:** if something goes wrong, switch on **F11 → System → Log**. You no longer need to make a file for it.
  [Make a log](/help/troubleshooting/#make-a-log)
- **The update file is a ZIP now**, which every PC can open.

## v1.93

- **Bluetooth controllers on the Pi 500**, one at a time. Tested with one PlayStation 4 type controller, for up to 65 minutes. Other controllers
  are not tested there yet. [How to pair one](/guides/picture-sound-controllers/#bluetooth-controllers)

## v1.92

- **Raspberry Pi 5, experimental.** Pi4000 now also starts on the newer Pi 5 board, "Rev 1.1". The older "Rev 1.0" is not supported. One user
  has it running, but most things are not tested yet. [What to know first](/hardware/pi-5/)

## v1.91

- **Bluetooth controllers: buttons no longer go dead** in the middle of a game. Pi4000 threw signals away when they came in pieces.
- **Bluetooth controllers that connected but then only blinked** now work. Some PlayStation 4 type controllers wait for Pi4000 to begin. Both
  fixes worked with one such controller in a test version on a Pi 500. They are not tested on a Pi 3, Zero 2 W, 4 or 400 yet.
- **Fast RAM: Max or 8 MB**, for old programs that cannot handle more. [When to use it](/guides/disks-and-workbench/#old-programs-and-fast-ram).
  A user confirmed that it works ([issue 63](https://github.com/simplemusic-repo/Pi4000/issues/63)).

## v1.90

- **PlayStation 4 controllers over Bluetooth:** Pi4000 drops damaged signals however long you play. Before, one could slip through about every
  17 minutes and press a button that nobody pressed. A test version ran for 44 minutes on a Pi 500.
  Not tested on a Pi 3, Zero 2 W, 4 or 400 yet.
- **Coming from v1.85 or v1.86** with an Xbox or other Bluetooth LE controller?
  [Pair it once more](/guides/picture-sound-controllers/#bluetooth-controllers), if you have not done so since v1.87.

## v1.89

- **Steadier WLAN when you copy a lot from the network share.** Pi4000 now waits when the WLAN chip needs a break. It did not
  cure the long copies that stopped on a user's Pi 3. v1.95 did ([issue 61](https://github.com/simplemusic-repo/Pi4000/issues/61)).
- **Several access points with the same name:** Pi4000 stays with the strongest one.

## v1.88

- **The SD card gets a second chance**, on all models. If a write fails, Pi4000 starts the card again and repeats it. Before, installing
  software to a folder drive stopped with "Please replace volume" on a user's Pi 3. In the end it was one of their SD cards
  ([issue 62](https://github.com/simplemusic-repo/Pi4000/issues/62)).

## v1.87

- **Xbox controllers over Bluetooth work.** A user confirmed it on a Pi 4 ([issue 60](https://github.com/simplemusic-repo/Pi4000/issues/60)).
  If you paired yours with v1.85 or v1.86, [pair it once more](/guides/picture-sound-controllers/#bluetooth-controllers).
- **WLAN comes back by itself** if its chip stops during a copy. On a user's Pi 3 the copy still broke off, so v1.89 goes further.

## v1.86

- **Buttons of Bluetooth LE controllers.** This was the second part of the work on Xbox controllers. They needed v1.87 as well.
- **Absolute Inebriation**, the demo by Virtual Dreams: no more bright dashes beside the turning boxes. Tested on a PC only.

## v1.85

- **Bluetooth LE**, which newer Xbox controllers need, on the Pi 3, Zero 2 W, 4 and 400. They only worked from v1.87 on.

## v1.84

- **Network drives at the start.** After a quick start, `WaitNet` could give up too early, and the network drive was missing. It now also
  waits for the Amiga's own address. A user confirmed the fix on a Pi 4 ([issue 59](https://github.com/simplemusic-repo/Pi4000/issues/59)).
  [How to use it](/guides/network/#mount-a-network-drive-at-the-start)

## v1.83

- **Removed Bluetooth controllers stay away** until you search for them again, and the menu shows a controller's name instead of a
  question mark. Tested on a PC only.

## v1.82

- **Right colours in Toki.** Parts of the next picture showed up too early while the screen moved. Other games that draw at the last moment
  may look better too ([issue 57](https://github.com/simplemusic-repo/Pi4000/issues/57)). Tested on a PC only.

## v1.81

- **HDMI lockstep**, a second way to smooth scrolling, on all models except the Pi 500. Not tested on a real Pi yet.
  [What it does](/guides/picture-sound-controllers/#the-small-hitch-every-12-seconds)
- **Two demos:** Rampage by TEK no longer hangs in its second scene, and the solid objects in Absolute Inebriation are drawn correctly
  ([issue 58](https://github.com/simplemusic-repo/Pi4000/issues/58)). Set **F11 → System → CPU speed** to `68000` for Absolute Inebriation. It may still stop in a later
  part. Tested on a PC only.

## v1.80

- **More Bluetooth controllers.** An 8BitDo SN30 Pro now works in all its modes. A user confirmed it on a Pi 400
  ([issue 56](https://github.com/simplemusic-repo/Pi4000/issues/56)).

## v1.79

- **Jump with the keyboard.** Set **F11 → Controller → Keyboard joystick** to **Arrows+Ctrl+Alt**, and Alt is the second fire button. The user
  who asked for it confirmed that it works.

## v1.78

- **The mouse no longer stops after a few seconds** on the Pi 4, 400 and 500. This happened with a wireless set by Rapoo, and its owner confirmed
  the fix on a Pi 4 ([issue 53](https://github.com/simplemusic-repo/Pi4000/issues/53)). Other USB devices gain from it too.

## v1.77

- **Starts in seconds.** On a Pi 400, the Workbench is there about 2.5 seconds after Pi4000 starts. Before, it took about 13. The Pi's own
  start comes on top, as ever. The gain is for the Pi 4 and 400.
- **Quick start** remembers your Pi, so that later starts are quicker. [What to know](/guides/getting-started/#later-starts-are-quicker)

## v1.76

- **Setups for your controller** under your own names, such as one with autofire and one without.
  [How to save one](/guides/picture-sound-controllers/#a-setup-for-each-kind-of-game)
- **The F11 menu always has the same size**, whatever the Amiga shows.
- **Menu button** has moved to **F11 → CD32 pad**.

The controller setups have not been tested on a real Pi yet.

## v1.75

- **Smooth scrolling.** A new switch removes the small hitch about every 12 seconds. A user confirmed it on a Pi 3B+
  ([issue 51](https://github.com/simplemusic-repo/Pi4000/issues/51)). [How to switch it on](/guides/picture-sound-controllers/#the-small-hitch-every-12-seconds)

## v1.74

- **A faster CPU**, on all models, mostly for 3D games. How much it brings depends on the program. The project tested it on a PC and has not
  measured it on a real Pi yet.

## v1.73

- **Full-screen 3D** with the 3D unit of the Pi 4 and 400, for programs that use `ogles3.library` or PiStorm3D. Tested on a Pi 400 by the user
  who found the fix ([issue 49](https://github.com/simplemusic-repo/Pi4000/issues/49)). [How to use it](/guides/picture-sound-controllers/#3d-programs)
- **Right colours in the browser Amelinium** on 32-bit screens, with the same new screen modes. A user confirmed it on a Pi 4
  ([issue 48](https://github.com/simplemusic-repo/Pi4000/issues/48)).

## v1.72

- **Many more USB controllers** on the Pi 4 and 400: Xbox, PlayStation, Switch Pro, and old and simple ones. Tested with simulated controllers only.
  [Which ones](/guides/picture-sound-controllers/#usb-controllers)
- **F11 → Controller** now names a USB controller that Pi4000 cannot use.

## v1.71

- **Every button of your controller reaches the Amiga**, once you have
  [set it up](/guides/picture-sound-controllers/#set-up-the-buttons-of-your-controller). Not tested on a real Pi yet.
- **The F11 menu fits on low pictures** again.

## v1.70

- **Controller setup.** Tell Pi4000 which button of your controller is which. Not tested on a real Pi yet.
- **USB adapters with two sockets** work on the Pi 4 and 400, one socket for each Amiga port. Not tested on a real Pi yet.

## v1.69

- **Important: files on the card could get damaged**, on all models. This could happen when a file was replaced, emptied or deleted over the
  network share while the Amiga or Pi4000 was still writing it. Disk images in use were not affected. If your version is older, update.

If you did this with an older version, let a PC check the card once. On Windows, right-click the drive **PI4000** and choose
**Properties**, **Tools**, **Check**. On a Mac, use First Aid in Disk Utility.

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

- **The F11 menu by controller.** Choose a button that opens it, under **F11 → Controller → Menu button**. Since v1.76
  it is in **F11 → CD32 pad**.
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
