---
title: Keys and menus
description: All Pi4000 key combinations and what is in the F11 settings menu.
---

## Keys

| Key | Function |
| --- | --- |
| **F11** or **Ctrl + Esc** | Settings |
| **F12** or **Ctrl + Tab** | Floppy menu (keys 1 to 4 choose DF0 to DF3) |
| **Shift + F11** or **Ctrl + Shift + Esc** | Pause or resume the Amiga |
| **Ctrl + both Amiga keys** (Windows keys) | Amiga reset |
| **Ctrl + left Alt + F11** | Amiga reset |
| **Ctrl + left Shift + F11** or **Ctrl + left Shift + Backspace** | Restart the whole Pi |
| **Ctrl + F10** or **Fn + F10** (Pi 400) | Power off |
| **Print** | Screenshot into `amiga/scr` |

In the menus, Up and Down choose, Left and Right change a value, and Enter or Space does it. Esc or Backspace goes one step
back, and F11 or F12 closes the menu at once. In the floppy menu, a letter jumps to the next name that starts with it, and Shift with Up or Down turns a
page (since v2.01).

**No right Windows key?** On keyboards such as the Pi 400's, **F11 → System → Right Ctrl → Right Amiga** turns the right
Ctrl key into the right Amiga key.

The keys are also listed on screen, in **F11 → Help → Keys**.

![The list of keys in the Help menu](../../../assets/help-keys.png)

## Settings (F11)

![The settings menu, open at System](../../../assets/menu-f11.png)

You can [try this menu](/#menu) on the start page. It explains every row.

| Area | What is in it |
| --- | --- |
| System | Kickstart, CPU speed, Chip RAM speed, Pi clock and temperature, AGA or ECS, PAL or NTSC, quick start, Compatibility for [systems made for UAE](/guides/disks-and-workbench/#systems-made-for-uae), Amiga reset, log, Pi4000 update |
| Memory | Size of the Chip RAM, Fast RAM at Max or 8 MB, and how much memory is free |
| Display | Scanlines, CRT mask, size, scale, brightness, gamma, flicker fixer, HDMI output, smooth scrolling, temperature on the screen |
| Drives | Floppy drives and turbo, [real floppy drive](/guides/disks-and-workbench/#real-floppy-disks), hard disks DH0 to DH15, CD drive, USB stick (Pi 4, 400 and 500), new hard disk |
| Controller | Your saved setups, Amiga port, fire, fire 2, jump, autofire, keyboard joystick, mouse speed |
| CD32 pad | CD32 pad on or off, which button of your controller is which, menu button |
| Bluetooth | On or off, search for, pair and show controllers |
| WLAN | On or off, network, status, file page address, network share |
| Sound | Output, volume, CD music, floppy drive sounds, stereo, pseudo stereo, audio filter, channels |
| Menu | [Language](#menu-language) |

Below them are the actions:

- **Save** keeps the settings. After some changes the Pi restarts, and the menu then shows "+ restart".
- **Defaults** goes back to the settings of a new card. Choose **Save** afterwards to keep them.
- **Restart** restarts without saving.
- **Power off** finishes writing and tells you when you can switch off.
- **Close** closes the menu, and **Help** shows the folders, the keys and how to set up the graphics card.

## Menu language

**F11 → Menu → Language** offers English and German, and since v2.02 also Spanish, French and Italian. Choose **Save** to keep it. A few
texts stay English. The keyboard for the WLAN password has the American layout in every language but German.

**A language of your own** comes from a simple text file:

1. Take [one of the project's files](https://github.com/simplemusic-repo/Pi4000/tree/main/image/lang) and translate the right side of each line.
2. Save it under the short code of the language, such as `nl.txt` for Dutch, in `amiga/sys/lang` on the drive **PI4000**. Make the folder first.
3. Restart the Pi and choose the language in the menu.

Only the letters of Western Europe are there. The [project's notes](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/LANGUAGES.md) say more. Spanish and
Italian have not been checked by native speakers yet. If you find a mistake, please open an
[issue](https://github.com/simplemusic-repo/Pi4000/issues).
