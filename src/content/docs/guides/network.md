---
title: WLAN and network
description: Copy files to Pi4000 over WLAN and take the Amiga online.
head:
  - tag: title
    content: "Take the Amiga online over WLAN (Wi-Fi) | Pi4000"
---

WLAN does two things: it lets you copy files to the SD card from another device, and it connects the Amiga itself.

Pi4000 only uses WLAN. A network cable does not work, even if your Pi has a socket for one.

## Connect to WLAN

1. Press **F11 → WLAN** and switch it on.
2. Open **Network**, choose yours and enter the password.

   ![The list of networks](../../../assets/menu-wlan-list.png)

3. Wait until the status says **connected**.

![The WLAN page of the settings menu](../../../assets/menu-wlan.png)

Pi4000 can join WPA2 networks with a password, and open ones. It cannot join WPA3-only or WPA2-Enterprise networks. Hidden
networks do not appear in the list. The Pi 3B only sees 2.4 GHz networks.

**"No network found"?** On a new card, this was a fault. [Update](/guides/updating/) to v1.98 or newer.

## Copy files from another device

| From | Open |
| --- | --- |
| Any browser, also on a phone | `http://pi4000.local` |
| Windows Explorer | `\\PI4000\amiga` |
| Mac Finder | `smb://pi4000.local/amiga` |

For the network share, use any user name and the password `amiga`. If the name does not work, use the address shown in the
menu. A hard disk image, floppy or CD that the Amiga is using is locked.

To change the password, put the card into your PC, open `amiga/dat/wlan.txt` on the drive **PI4000** and change the line `smb_password=`. The
file is there once you have set up WLAN.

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

**FTP lists stay empty?** Update to v1.99 or newer, or choose "passive" in the FTP program. The FTP of Directory Opus works for a user since then
([issue 71](https://github.com/simplemusic-repo/Pi4000/issues/71)). For servers on the internet, "active" also needs a home router that helps with it.

## Let other devices reach the Amiga

Normally the Amiga sits behind the Pi. It reaches the internet and your home network, but nothing reaches it. For network
games, or an FTP server on the Amiga, give it its own address (since v1.47):

1. Set **F11 → WLAN → Amiga in network** to **Own address**, then **Save**.
2. Restart the Amiga. Your router gives it an address, which the menu shows.

:::caution[Only partly proven]
It worked in a test on a Pi 500, but not for one user ([issue 21](https://github.com/simplemusic-repo/Pi4000/issues/21)). It may
depend on your router.
:::

In this mode the Amiga cannot reach the Pi's own file page and share. If your router gives it no address, go back to
**Behind the Pi**.

## Mount a network drive at the start

The Amiga is ready after a few seconds, but WLAN needs 5 to 15 seconds to connect. A network drive in `S:User-Startup` then
comes too early.

The Shell command `WaitNet` (since v1.54) waits until WLAN is connected, for 30 seconds at most. Since v1.84 it also waits until the
Amiga has [its own address](#let-other-devices-reach-the-amiga), if you use one. A user confirmed on a Pi 4 that the drive is then there
after the first start, but reports that it is missing again with v1.93 ([issue 59](https://github.com/simplemusic-repo/Pi4000/issues/59)).

1. Press **F11 → Drives**, set a free drive such as DH1 to `[tools]`, then **Save**.
2. In a Shell, type `copy tools:waitnet/WaitNet C:`
3. In `S:User-Startup`, put these lines after the network block, with your mount command in the middle:

```
WaitNet
If NOT WARN
  ; mount your network drive here
EndIf
```

`WaitNet 60` waits for up to 60 seconds. If the drive is still missing, put `Wait 5` before the mount command. If the folder `waitnet` is
missing, see [Updating](/guides/updating/).

## If it does not work

1. Check that **F11 → WLAN** says **connected**.
2. In a Shell, type `ShowNetStatus`. Behind the Pi, `uaenet` should have the address 10.0.2.15.
3. Try `ping 10.0.2.2` (Pi4000), `ping 8.8.8.8` (the internet) and `ping aminet.net` (names).

Steps 2 and 3 with these addresses are for **Behind the Pi**.

**"Wrong password?" although it is correct?** After a quick restart, your router may still hold on to the Pi's last connection.
[Update](/guides/updating/) to v1.63 or newer: Pi4000 then signs off from the router before it restarts or switches off. This was tested
on a Pi 500, but not on other models yet.

If you pulled the power instead, wait a minute or two. Pi4000 keeps trying the saved network by itself.

A password you have just typed in is not tried again when it looks wrong. Check it and enter it once more.

**The share disappears during a long copy?** [Update](/guides/updating/) to v1.95 or newer. On a user's Pi 3, the WLAN stopped when a lot was
copied from the share, and since then it no longer does ([issue 61](https://github.com/simplemusic-repo/Pi4000/issues/61)).

**Slow copies from the Amiga to a network drive?** First copy the same files from a PC to that drive. If this is slow too, the drive is
the reason, as it can be with storage plugged into a router. If not, [make a log](/help/troubleshooting/#make-a-log) during the copy. Since v1.64
it shows where a copy has to wait.

More details are in the
[technical notes](https://github.com/simplemusic-repo/Pi4000/blob/main/docs/NETWORK.md).
