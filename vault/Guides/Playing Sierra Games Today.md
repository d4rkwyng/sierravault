---
title: "Playing Sierra Games Today"
type: guide
last_updated: "2026-12-31"
---
# Playing Sierra Games Today

<small style="color: gray">Last updated: December 31, 2026</small>

Most of Sierra's adventures run in ScummVM, a free program for current computers and handhelds. Older simulations, sports and strategy games need DOSBox Staging, and the Windows games of the late 1990s need a little help on current Windows. You need your own copy of each game: the [[Buying Guide]] lists what is on sale, and the [[Compatibility Guide]] has the full list of supported games and known fixes.

## Which Tool for Which Game

| Game | Use |
|------|-----|
| Sierra adventures from the 1980s and 1990s, such as *King's Quest I–VII*, *Space Quest*, *Police Quest I–IV*, *Leisure Suit Larry*, *Quest for Glory I–IV*, *Gabriel Knight 1–2* and *Phantasmagoria* | [ScummVM](#scummvm)[^ref-1] |
| Dynamix adventures: *Rise of the Dragon*, *Heart of China*, *The Adventures of Willy Beamish* | [ScummVM](#scummvm)[^ref-1] |
| Coktel Vision adventures, such as *Gobliiins* and *Lost in Time* | [ScummVM](#scummvm)[^ref-1] |
| DOS simulations, sports and strategy games, such as *Red Baron*, *NASCAR Racing 2*, *Caesar* and *Lords of the Realm* | [DOSBox Staging](#dosbox-staging) |
| Windows games from 1995 on, such as *Quest for Glory V*, *Mask of Eternity*, *Gabriel Knight 3* and *Caesar III* | [Windows, with helpers](#windows-9598-games) |

Many GOG versions come already set up with ScummVM or DOSBox, so on Windows they need none of the steps below; the [[Compatibility Guide#GOG Packaging|Compatibility Guide]] says which uses what.

## ScummVM

ScummVM replaces a game's original program and plays its data files directly. Version 2026.4.0 is out for Windows, macOS 10.13 or later (Intel and Apple Silicon) and Linux.[^ref-8]

1. Download ScummVM from [scummvm.org](https://www.scummvm.org/downloads/).[^ref-8]
2. Find the game's data files:
   - **Discs or floppies:** copy the files into a folder.
   - **GOG, on Windows:** use the folder where the game is installed.
   - **GOG, on macOS or Linux:** unpack the Windows installer with innoextract, or run it under Wine.[^ref-65]
   - **Steam:** use the game's folder in your Steam library.
3. In ScummVM, click **Add Game** and choose that folder.[^ref-41]
4. Select the game and click **Start**.[^ref-41]

**Better music:** many Sierra games support the Roland MT-32 sound module. ScummVM can emulate one, but "you must provide the original MT-32 ROMs". Put them in the game's folder or ScummVM's extra path and choose the MT-32 emulator as the music device.[^ref-9]

**Two versions of King's Quest I:** GOG sells the original game,[^ref-5] while Steam's King's Quest Collection has the 1990 remake.[^ref-31][^ref-67]

## DOSBox Staging

DOSBox Staging emulates a DOS computer, for games ScummVM doesn't support. Among them are:

- [[1989 - A-10 Tank Killer|A-10 Tank Killer]] and [[1990 - Red Baron|Red Baron]]
- [[1992 - Aces of the Pacific|Aces of the Pacific]], [[1993 - Aces Over Europe|Aces Over Europe]] and [[1994 - Aces of the Deep|Aces of the Deep]]
- [[1994 - Metaltech - Earthsiege|Metaltech: Earthsiege]]
- [[1995 - IndyCar Racing II|IndyCar Racing II]] and [[1996 - NASCAR Racing 2|NASCAR Racing 2]]
- [[1992 - Caesar|Caesar]] and [[1995 - Caesar II|Caesar II]]
- [[1994 - Lords of the Realm|Lords of the Realm]] and [[1996 - Lords of the Realm II|Lords of the Realm II]]
- [[1992 - The Incredible Machine|The Incredible Machine]]

To set one up:

1. Download it from [dosbox-staging.org](https://www.dosbox-staging.org/).[^ref-2]
2. Make a folder for the game. Inside it, make a folder called `drives`, and inside that, one called `c`. DOSBox Staging treats `drives/c` as the DOS hard drive.[^ref-68]
3. Put the game's files in `drives/c`.
4. Open the game's folder with DOSBox Staging. On Windows, right-click it and choose **Open with DOSBox Staging**.[^ref-68]
5. Type the name of the game's program and press Enter.

It can also emulate the MT-32, again only with the original ROM data.[^ref-10] USB controllers are detected and act as a DOS joystick.[^ref-69] On Windows, [SierraHelp](https://sierrahelp.com/) offers ready-made installers for many Sierra games.[^ref-4]

### Speed Problems

- **Too fast:** press Ctrl+F11 (Cmd+F11 on macOS) until the game feels right.[^ref-64]
- **Too slow:** press Ctrl+F12 (Cmd+F12 on macOS). Use the lowest value that runs well, because going higher "only increases the chance of audio glitches".[^ref-64]
- **To keep the setting:** save the number in the window's title bar in the configuration file, as `cpu_cycles` if the title bar first showed 3000 (a real-mode game) or `cpu_cycles_protected` if it first showed 60,000 (a protected-mode game).[^ref-64] An older configuration that uses `cycles` still works.[^ref-47]

## Windows 95/98 Games

These games are not on ScummVM's list,[^ref-1] and were made for Windows 95 and 98:

- [[1995 - 3-D Ultra Pinball|3-D Ultra Pinball]] and [[1995 - Trophy Bass|Trophy Bass]]
- [[1996 - Earthsiege 2|Earthsiege 2]] and [[1999 - Starsiege|Starsiege]]
- [[1997 - Red Baron II|Red Baron II]] and [[1998 - Red Baron 3D|Red Baron 3D]]
- [[1997 - Shivers Two - Harvest of Souls|Shivers Two]]
- [[1998 - King's Quest - Mask of Eternity|King's Quest: Mask of Eternity]]
- [[1998 - Quest for Glory V - Dragon Fire|Quest for Glory V: Dragon Fire]]
- [[1998 - Police Quest - SWAT 2|SWAT 2]]
- [[1999 - Gabriel Knight 3 - Blood of the Sacred, Blood of the Damned|Gabriel Knight 3]]
- [[1998 - Caesar III|Caesar III]], [[1999 - Pharaoh|Pharaoh]] and [[2000 - Zeus - Master of Olympus|Zeus: Master of Olympus]]

If a game won't install or run:

- **The installer won't start.** It may be a 16-bit program, which 64-bit Windows can't run. [OTVDM](https://github.com/otya128/winevdm) runs 16-bit Windows programs on 64-bit Windows.[^ref-7]
- **The graphics are broken.** [dgVoodoo2](http://dege.freeweb.hu/dgVoodoo2/) translates old DirectX and 3dfx Glide graphics for current systems.[^ref-6] Copy its 32-bit files into the game's folder, from `MS\x86` for DirectX or `3Dfx\x86` for Glide,[^ref-46] then adjust the settings with dgVoodooCpl.[^ref-44] Never copy them into a Windows system folder.[^ref-45]
- **The game needs an update.** SierraHelp keeps Sierra's official patches, including those for the *3-D Ultra* series.[^ref-39]
- **Nothing else works.** [86Box](https://github.com/86Box/86Box) emulates a whole older PC, on which you can install your own copy of Windows 98.[^ref-70]

*Caesar III* and *Pharaoh* also have fan-made engines for current systems; see [[Compatibility Guide#City-Builders|City-Builders]] in the Compatibility Guide.

## Steam Deck

1. In Desktop Mode, install ScummVM[^ref-3] or DOSBox Staging[^ref-38] from Flathub.
2. Add your games as described above.
3. To start ScummVM from Gaming Mode, open Steam in Desktop Mode, click **add a game**, then **add a Non-Steam game**, and pick ScummVM.[^ref-40]
4. To change the controls, use the **Keymaps** tab in ScummVM's options.[^ref-42]

Windows games run through Proton, Valve's compatibility tool based on Wine.[^ref-71]

## macOS

ScummVM[^ref-8] and DOSBox Staging[^ref-2] both run natively on Apple Silicon. If macOS refuses to open one of these programs, try to open it once, then go to **System Settings > Privacy & Security**, scroll down and click **Open Anyway**.[^ref-48] For Windows games, and for older versions of macOS, see the [[Compatibility Guide]].

## Manuals and Copy Protection

Some Sierra games ask for a word, code or picture from the manual before they let you play on. If yours is missing, try:

- the extras that come with GOG's versions
- [ReplacementDocs](https://www.replacementdocs.com/), an archive of game manuals[^ref-37]
- [The Sierra Chest](https://web.archive.org/web/20250809090332/https://sierrachest.com/) (archived copy), which has a "Manuals & inserts" section[^ref-36]

## See Also

- [[Compatibility Guide]]
- [[Buying Guide]]
- [[Platform Guide]]
- [[Engine Index]]
- [[Fan Remake Projects]]
- [[Fan Resources]]

## References

[^ref-1]: [ScummVM Compatibility List – 2026.4.0](https://www.scummvm.org/compatibility/2026.4.0/) — "Sierra Game Compatibility Chart" of per-game support levels, e.g. "sci:iceman Excellent", "sci:rama Good", "agi:troll Good", "adl:hires1 Good", "agi:kq1 Good", "sci:gk2 Excellent", "sci:phantasmagoria2 Excellent", "dgds:rise Good"
[^ref-2]: [DOSBox Staging](https://www.dosbox-staging.org/) — Feature list: "Authentic zero-config CRT emulation", "Integrated Roland MT-32 emulation", "Built-in FluidSynth MIDI synth", "Modern 10-axis controller support", "64-bit dynamic recompilation for improved performance (ARM & x64)"; "Aspect ratio correct output & image captures by default"
[^ref-3]: [Flathub – ScummVM](https://flathub.org/apps/org.scummvm.ScummVM) — Flatpak package org.scummvm.ScummVM
[^ref-4]: [The Sierra Help Pages](https://sierrahelp.com/) — "a collection of tips, help, tools and patches to get your games running on newer, faster computers"; game installers section
[^ref-5]: [GOG – King's Quest 1+2+3](https://www.gog.com/en/game/kings_quest_1_2_3) — "Includes the original King's Quest: Quest for the Crown, King's Quest II... and King's Quest III"; $9.99; Windows
[^ref-6]: [dgVoodoo2](http://dege.freeweb.hu/dgVoodoo2/) — Implements "Glide 2.11, Glide 2.45, Glide 3.1 and Glide 3.1 Napalm", "DirectX 1-7", Direct3D 8.1 and 9
[^ref-7]: [OTVDM / winevdm](https://github.com/otya128/winevdm) — "16-bit Windows (Windows 1.x, 2.x, 3.0, 3.1, etc.) on 64-bit Windows"
[^ref-8]: [ScummVM – Downloads](https://www.scummvm.org/downloads/) — Version 2026.4.0; "macOS 10.13+ for Intel and Apple Silicon"; Windows installer and zip; Flatpak, Snap and distribution packages
[^ref-9]: [ScummVM Documentation – Understanding the audio settings](https://docs.scummvm.org/en/latest/advanced_topics/understand_audio.html) — "you must provide the original MT-32 ROMs"; "You don't need to enable True Roland MT-32 in the MT-32 tab, ScummVM does this automatically"
[^ref-10]: [DOSBox Staging manual – Roland MT-32](https://www.dosbox-staging.org/0.83/manual/sound/sound-devices/roland-mt-32/) — "Emulating the Roland MT-32 requires the original ROM data from the hardware itself"
[^ref-31]: [Gamezebo – King's Quest I review, August 6, 2009 (Wayback, November 13, 2013)](http://web.archive.org/web/20131113034647/http://www.gamezebo.com:80/games/kings-quest-i-quest-crown/review) — "The version of King's Quest included in the King's Quest Collection is an updated version from 1990"
[^ref-36]: [The Sierra Chest (Wayback, 2025-08-09)](https://web.archive.org/web/20250809090332/https://sierrachest.com/) — Menu includes "Manuals & inserts"
[^ref-37]: [ReplacementDocs](https://www.replacementdocs.com/) — "The original web archive of game manuals"
[^ref-38]: [Flathub – DOSBox Staging](https://flathub.org/apps/io.github.dosbox-staging) — Flatpak package io.github.dosbox-staging
[^ref-39]: [SierraHelp – 3-D Ultra Series Updates](https://sierrahelp.com/Patches-Updates/Patches-Updates-Games/3-DUltraSeriesUpdates.html) — official updates, e.g. "This file will update Cool Pool to version 1.01"; "This file updates Lionel Train Town 1.0 to 1.1"
[^ref-40]: [Steam Support – Steam Deck and Steam Machine Desktop: FAQ](https://help.steampowered.com/en/faqs/view/671A-4453-E8D2-323C) — "click the 'add a game' button in the lower left corner, click 'add a Non-Steam game', then find the application you installed in the list"
[^ref-41]: [ScummVM Documentation – Adding and playing a game](https://docs.scummvm.org/en/latest/use_scummvm/add_play_games.html) — "In the Launcher window, click Add Game"; "highlight the game by clicking on it, and then click Start"
[^ref-42]: [ScummVM Documentation – Keymaps](https://docs.scummvm.org/en/latest/settings/keymaps.html) — "Use the Keymaps tab to assign actions to keyboard keys or shortcuts, or to mouse or joystick buttons"
[^ref-44]: [dgVoodoo2 – General Readme](http://dege.freeweb.hu/dgVoodoo2/ReadmeGeneral/) — "you can either use dgVoodoo Control Panel (dgVoodooCpl) or edit it manually"; "For native usage you always need the 32bit (x86) version dlls"
[^ref-45]: [dgVoodoo2 – DirectX Readme](http://dege.freeweb.hu/dgVoodoo2/ReadmeDirectX/index.html) — "NEVER COPY DDRAW.DLL, D3D8.DLL and D3D9.DLL INTO SYSTEM FOLDERS!! ALWAYS USE A LOCAL INSTALLATION FOR A GAME!"; dgVoodoo's d3dimm.dll holds Direct3D up to version 7
[^ref-46]: [dgVoodoo2 – Release 2.87.8 (GitHub)](https://github.com/dege-diosg/dgVoodoo2/releases/tag/v2.87.8) — released 18 Dec 2026; the dgVoodoo2_87_8.zip archive holds dgVoodooCpl.exe, MS/x86 (D3D8.dll, D3D9.dll, D3DImm.dll, DDraw.dll) and 3Dfx/x86 (Glide DLLs)
[^ref-47]: [DOSBox Staging – 0.82.0 release notes](https://www.dosbox-staging.org/download/release-notes/0.82.0/) — "cpu_cycles — Global or real mode only cycles setting"; "The legacy cycles setting is still available for backward compatibility with existing configs"
[^ref-48]: [Apple Support – Safely open apps on your Mac](https://support.apple.com/en-us/102445) — "Open System Settings. Click Privacy & Security, scroll down, and click the Open Anyway button"
[^ref-64]: [DOSBox Staging 0.83 manual – CPU](https://www.dosbox-staging.org/0.83/manual/system/cpu/) — real-mode and protected-mode cycle settings and defaults; Ctrl+F11 and Ctrl+F12 hotkeys; title-bar value
[^ref-65]: [ScummVM documentation – Game files](https://docs.scummvm.org/en/latest/use_scummvm/game_files.html) — "for GOG.com games, use innoextract to unpack game files from the installer without actually running it"; Wine as the alternative
[^ref-67]: [ScummVM Wiki – Where to get the games](https://wiki.scummvm.org/index.php/Where_to_get_the_games) — Steam: "King's Quest Collection: King's Quest (SCI)", the 1990 remake; GOG: "King's Quest 1+2+3: King's Quest"
[^ref-68]: [DOSBox Staging 0.83 – Setting up Prince of Persia](https://www.dosbox-staging.org/0.83/getting-started/setting-up-prince-of-persia/) — "The recommended way to mount the C: drive is to create a drives subfolder inside your game folder"; "select Open with DOSBox Staging in the context menu"
[^ref-69]: [DOSBox Staging 0.83 manual – Joystick](https://www.dosbox-staging.org/0.83/manual/input/joystick/) — "automatically detects your modern USB controller and maps it to the emulated analog joystick"
[^ref-70]: [86Box (GitHub)](https://github.com/86Box/86Box) — "Emulator of x86-based machines"; version 6.0 released May 31, 2026
[^ref-71]: [Proton (GitHub)](https://github.com/ValveSoftware/Proton) — "Compatibility tool for Steam Play based on Wine and additional components"
