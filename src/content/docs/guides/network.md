---
title: WLAN and network
description: Copy files to Pi4000 over WLAN and take the Amiga online.
---

WLAN does two things: it lets you copy files to the SD card from another device, and it connects the Amiga itself.

:::note[Raspberry Pi 500]
WLAN support for the Pi 500 is currently in beta and not in a released version yet. See [Raspberry Pi 500](/hardware/pi-500/#wlan).
:::

## Connect to WLAN

1. Press **F11 → WLAN** and switch it on.
2. Open **Network**, choose yours and enter the password.
3. Wait until the status says **connected**.

![The WLAN page of the settings menu](../../../assets/menu-wlan.png)

Pi4000 can join WPA2 networks with a password, and open ones. It cannot join WPA3-only or WPA2-Enterprise networks. Hidden
networks do not appear in the list. The Pi 3B only sees 2.4 GHz networks.

## Copy files from another device

| From | Open |
| --- | --- |
| Any browser, also on a phone | `http://pi4000.local` |
| Windows Explorer | `\\PI4000\amiga` |
| Mac Finder | `smb://pi4000.local/amiga` |

For the network share, use any user name and the password `amiga`. If the name does not work, use the address shown in the
menu. A hard disk image, floppy or CD that the Amiga is using is locked.

:::caution
Use this only in your own home network. The transfer is not encrypted, and the WLAN password is stored as plain text on the
SD card.
:::

## Take the Amiga online

The Amiga sees a network card called `uaenet.device`. It needs TCP/IP software, which an installer sets up once:

1. Press **F11 → Drives**, set a free drive such as DH1 to `[tools]`, then **Save**.
2. On the Workbench, open the drive `tools`, then `wifi`, and double-click **WiFi-Install**.
3. Test it in a Shell with `ping aminet.net`.

Afterwards you can set the DH drive back to **Off**.

| Your system | What the installer does |
| --- | --- |
| AmigaOS 3.2 | Sets up Roadshow, which comes with it |
| 3.0, 3.1, or 3.5/3.9 without Genesis set up | Installs the free AmiTCP_NG |
| Genesis, Miami or another one | Asks first |

For your own software, choose the SANA-II device `uaenet.device`, unit 0, with DHCP.

## Let other devices reach the Amiga

Normally the Amiga sits behind the Pi. It reaches the internet and your home network, but nothing reaches it. For network
games, or an FTP server on the Amiga, give it its own address (since v1.47):

1. Set **F11 → WLAN → Amiga in network** to **Own address**, then **Save**.
2. Restart the Amiga. Your router gives it an address, which the menu shows.

:::caution[Not reliable yet]
This is new. With v1.50, one user still could not reach the Amiga from other devices
([issue 21](https://github.com/simplemusic-repo/Pi4000/issues/21)).
:::

In this mode the Amiga cannot reach the Pi's own file page and share. If your router gives it no address, go back to
**Behind the Pi**.

## If it does not work

1. Check that **F11 → WLAN** says **connected**.
2. In a Shell, type `ShowNetStatus`. Behind the Pi, `uaenet` should have the address 10.0.2.15.
3. Try `ping 10.0.2.2` (Pi4000), `ping 8.8.8.8` (the internet) and `ping aminet.net` (names).

Steps 2 and 3 with these addresses are for **Behind the Pi**. More details are in the
[technical notes](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/NETWORK.md).
