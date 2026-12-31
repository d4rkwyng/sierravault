---
title: "Patch & Compatibility Guide"
type: guide
last_updated: "2026-12-31"
---
# Patch & Compatibility Guide

<small style="color: gray">Last updated: December 31, 2026</small>

This guide highlights essential fixes, installers, and configuration tips for running Sierra-era games on modern systems. [[Playing Sierra Games Today]] gives step-by-step setups, the [[Platform Guide]] covers the original machines, and the [[Buying Guide]] lists where the games are sold.

## Essential Sources
- [SierraHelp.com](https://sierrahelp.com/) – Community-made installers that set games up in DOSBox or ScummVM, plus official and third-party patch mirrors for a long list of Sierra releases.[^ref-18][^ref-20]
- [ScummVM](https://www.scummvm.org/) – Runs Sierra's AGI and SCI adventures, with fixes for bugs in the original games.[^ref-1][^ref-4]
- [DOSBox Staging](https://www.dosbox-staging.org/) – A DOSBox fork with built-in MT-32 and FluidSynth music, for DOS games ScummVM does not support.[^ref-11]
- [SpaceQuest.net](https://spacequest.net/) – *Space Quest* tribute site with a news archive, links and a message board.[^ref-48]
- [QuestForMoreGlory.com (archived)](https://web.archive.org/web/20240322150642/http://www.questformoreglory.com/) – Fan site, no longer online at its old address: *Quest for Glory* game help, downloads, new installers, and 64-bit patches for *Quest for Glory V*.[^ref-29]

## Steam Deck Compatibility

On the Steam Deck, ScummVM covers most Sierra adventures and DOSBox Staging covers the DOS games ScummVM does not support. Both are on Flathub, as `org.scummvm.ScummVM`[^ref-12] and `io.github.dosbox-staging`.[^ref-13] The steps for installing them and adding games are in [[Playing Sierra Games Today]].

- **All-in-one packages:** EmuDeck includes ScummVM,[^ref-14] and RetroDECK runs DOS games through RetroArch's DOSBox Pure core.[^ref-15]
- **Screen size:** the Deck's display is 1280×800.[^ref-17] ScummVM's **Stretch mode** setting (Graphics tab) controls how a game fills it; with the OpenGL renderer the choices include "Fit to window" (the default) and "Fit to window (4:3)".[^ref-35]
- **Windows games:** Windows 95/98 titles run through Proton, Steam's compatibility layer for Windows games.

### Sierra Game Compatibility Summary (Steam Deck)

| Game Type | Method | Notes |
|-----------|--------|-------|
| AGI Games (KQ I–IV, SQ I–II, LSL 1) | ScummVM | Rated "Good" (KQ II "Excellent")[^ref-1] |
| SCI16 Games (KQ V–VI, SQ III–V) | ScummVM | Rated "Excellent"[^ref-1] |
| SCI32 Games (KQ VII, GK1, Phantasmagoria) | ScummVM | GK1 "Excellent"; KQ VII and Phantasmagoria "Good"[^ref-1] |
| DOS Simulations (Aces, Red Baron) | DOSBox Staging | SierraHelp hosts official updates, including joystick fixes[^ref-41][^ref-42] |

## ScummVM Version & Engine Support

**Current stable version:** 2026.4.0, dated October 10, 2026[^ref-4][^ref-7]
- [Compatibility list for 2026.4.0](https://www.scummvm.org/compatibility/2026.4.0/)
- [Compatibility list for the development version](https://www.scummvm.org/compatibility/)

### Sierra-Specific Engines
ScummVM provides dedicated engines for Sierra games, with compatibility ratings of **Good** to **Excellent** on its compatibility list:[^ref-1]

**AGI Engine** – Sierra's Adventure Game Interpreter (1984–1989; 14 games)[^ref-9][^ref-55] – all rated "Good" except *King's Quest II* ("Excellent"):[^ref-1]
- *King's Quest I–IV*
- *Space Quest I–II*
- *Leisure Suit Larry 1* (original)
- *Police Quest 1* (original)
- *Manhunter 1–2*
- *Gold Rush!*
- *Mixed-Up Mother Goose* (original)
- *The Black Cauldron*
- *Donald Duck's Playground*

ScummVM also runs three earlier games that used parts of the AGI engine before it was finished: *Troll's Tale*, *Mickey's Space Adventure* and *Winnie the Pooh in the Hundred Acre Wood*, all rated "Good".[^ref-1][^ref-66]

**SCI Engine** – Sierra's Creative Interpreter (1988–1996):[^ref-10]
- *King's Quest I* SCI remake, *King's Quest IV* (SCI version), *King's Quest V–VII* (KQ7 rated "Good")
- *Space Quest I* VGA remake, *Space Quest III–VI* (SQ6 rated "Good")
- *Leisure Suit Larry 1* VGA remake, *Leisure Suit Larry 2, 3, 5, 6 and 7*
- *Police Quest 1* VGA remake, *Police Quest 2–4* (PQ4 rated "Good")
- *Police Quest: SWAT* (Good rating)
- *Quest for Glory I–IV* (including the QFG1 VGA remake)
- *Gabriel Knight 1* and *The Beast Within: A Gabriel Knight Mystery* (GK2)
- *Laura Bow 1–2*
- *Conquests of Camelot/Longbow*
- *EcoQuest 1–2*
- *Freddy Pharkas*
- *Pepper's Adventures in Time*
- *Phantasmagoria 1* (Good rating) and *Phantasmagoria 2: A Puzzle of Flesh*
- *Lighthouse* (Good rating)
- *Torin's Passage*
- *Shivers 1*[^ref-1]

Most of Sierra's other SCI games are on the list too. *Jones in the Fast Lane*, *Code-Name: Iceman*, both Dr. Brain SCI games, *Mixed-Up Fairy Tales*, *Slater & Charlie Go Camping*, *King's Questions* and *Hoyle* Volumes 1–3 are "Excellent"; *RAMA* and *Hoyle Classic Games* are "Good".[^ref-1]

**ADL Engine** – the *Hi-Res Adventure* series #0–#6 (*Mission Asteroid*, *Mystery House*, *The Wizard and the Princess*, *Cranston Manor*, *Ulysses and the Golden Fleece*, *Time Zone*, *The Dark Crystal*), all rated "Good"[^ref-1]

**Gob Engine** – Coktel Vision's adventures, including the three *Gobliiins* games, *Ween: The Prophecy*, *Fascination*, *Bargon Attack*, *Lost in Time*, *The Bizarre Adventures of Woodruff and the Schnibble* and *Urban Runner*, all rated "Excellent"; *Geisha* and two *Adibou* games are "Good"[^ref-1]

### Recent ScummVM Releases

Since 2026.1.0, ScummVM uses year-based version numbers and releases more often, roughly every three months: 2026.1.0 "Like a Version" (Jan 31), 2026.2.0 "Railmonicon" (Mar 28), 2026.3.0 "Carousels & Killer Whales" (Jun 20) and 2026.4.0 "Never-slop" (Oct 10).[^ref-2][^ref-5][^ref-6][^ref-4]

**Sierra-relevant additions:**
- **Dynamix DGDS engine** — *Rise of the Dragon* added in 2.9.0 (Dec 2024); *Heart of China* and *The Adventures of Willy Beamish* added in 2026.1.0. All three are rated "Good".[^ref-3][^ref-4][^ref-1]
- 2026.1.0 added **12 new engines** and "at least 194 titles", optional SDL3 builds, and Android/iOS upgrades[^ref-2]

**Sierra-related fixes in 2026.1.0:**[^ref-4]
- SCI: Fixed PHANT1 losing save files (a 2.9.0 bug)
- SCI: Fixed PQ2 phone when dialing wrong numbers
- SCI: Fixed script bugs in ECO1, LSL6 and PEPPER
- AGI and ADL: Added Text-to-Speech support

**Earlier SCI fixes (2.9.1, May 2025):**[^ref-4]
- Fixed QFG4 v1.0 crash in Thieves' Guild
- Fixed GK1 day 5 phone lockup
- Fixed KQ6 CD crash when talking to Rotten Tomato from the inventory window in high-resolution mode
- Fixed LSL1 lockup when entering casino
- Fixed SQ5 introduction comets not appearing on machines faster than a 386

### GOG Packaging
Many of GOG's Sierra releases run on ScummVM. Its pages say so for *King's Quest 1+2+3*[^ref-56] and *4+5+6*,[^ref-57] *Space Quest 1+2+3*[^ref-58] and *4+5+6*,[^ref-59] *Gabriel Knight 2*[^ref-60] and *Phantasmagoria*,[^ref-61] while the *Quest for Glory* collection still runs on DOSBox.[^ref-62] On 20 February 2026 the first *Space Quest* pack was updated to ScummVM 2026.1.0 and gained the VGA version of *Space Quest I*.[^ref-58] The *Police Quest Collection* (*Police Quest 1–4*) switched from DOSBox to ScummVM and gained cloud saves the same day.[^ref-46] *Gabriel Knight: Sins of the Fathers* v2 (29 October 2026) added a Windows version running on ScummVM, booting in SVGA mode, alongside the DOS version on DOSBox, with a launcher to pick between the two.[^ref-47] See the [[Buying Guide]] for which stores sell which games.

### Games NOT in ScummVM (Use DOSBox or Windows)
These titles do not appear on ScummVM's compatibility list:[^ref-1]
- *Quest for Glory V: Dragon Fire*
- *Gabriel Knight 3*
- *King's Quest: Mask of Eternity*
- *Shivers Two* (its game logic lives in native DLLs, not SCI scripts, so ScummVM detects it but marks it not implemented)[^ref-8]
- All Dynamix flight/mech sims
- *SWAT 2* and *SWAT 3* (*Police Quest: SWAT* is supported)
- *3-D Ultra* series

## DOSBox Staging

**Current version:** DOSBox Staging 0.83.1 (Nov 14, 2026)[^ref-50]
- [Download page](https://www.dosbox-staging.org/download/)
- Modern fork with built-in MIDI support[^ref-11]

### Key Features for Sierra Games
- **MT-32 emulation** – Integrated Roland MT-32 emulation; no hardware needed, but you must supply the MT-32 ROM files yourself (see [[Playing Sierra Games Today]])[^ref-11]
- **FluidSynth integration** – Built-in FluidSynth MIDI synth for General MIDI via soundfonts[^ref-11]
- **CRT shaders** – Zero-config CRT emulation[^ref-11]
- **Dynamic recompilation** – 64-bit dynamic recompilation on ARM and x64[^ref-11]
- **Mouse improvements** – Advanced built-in mouse driver[^ref-11]

If a game runs too fast or too slow, see "Speed Problems" in [[Playing Sierra Games Today]].

If you own the original discs or floppies, SierraHelp's installers can set a game up to start in DOSBox from a Windows shortcut. They do not include Sierra's commercial games, and they download DOSBox if it is missing.[^ref-18]

## Windows 11 Compatibility

### Known Issues
- **16-bit installers fail** – x64-based versions of Windows don't support 16-bit programs.[^ref-51] Use:
  - [OTVDM (winevdm)](https://github.com/otya128/winevdm) – a 16-bit Windows emulator ported to 64-bit Windows, for running `SETUP.EXE`: download it, run its "install" shortcut (or right-click `install.inf` and select "Install"), and 16-bit programs will then run directly. Repeat the install if a Windows update resets the registry[^ref-24]
  - SierraHelp's own installers, if you own the original discs[^ref-18]
- **Antivirus false positives** – SierraHelp notes that some anti-virus programs may give a false positive for some of its installers, "particularly true of Avast, Norton and McAfee"[^ref-18]

### Windows 95/98 Titles on Windows 11
- Use a current dgVoodoo2 release (v2.87.8 as of December 2026) for DirectDraw/Direct3D games. It re-creates old graphics interfaces on Windows 7 and later[^ref-25]
- SierraHelp has an installer for *King's Quest: Mask of Eternity* that works on 64-bit Windows and includes the official patch, and an experimental one for *Gabriel Knight 3* written for Windows XP and Vista. Both copy the whole game to the hard drive[^ref-18]

### City-Builders
Fan-made engines run two of [[Impressions Games]]' city-builders on current systems. All need the files from your own copy of the game.
- *Caesar III*: **Julius** keeps the original rules and improves the interface;[^ref-63] **Augustus** builds on it with gameplay changes[^ref-64]
- *Pharaoh*: **Akhenaten** is unfinished, but its authors say the early campaign missions play without major issues[^ref-65]

## macOS Compatibility (Sonoma/Sequoia/Tahoe/Golden Gate)

### macOS 14 Sonoma, macOS 15 Sequoia, macOS 26 Tahoe & macOS 27 Golden Gate
macOS 27 Golden Gate launched on September 14, 2026.[^ref-49]

Apple Silicon Macs require specific approaches:

**ScummVM** – Native Apple Silicon version available
- Download the macOS 10.13+ build for Intel and Apple Silicon from [scummvm.org](https://www.scummvm.org/downloads/)[^ref-7]
- Runs natively on Apple Silicon[^ref-7]

**DOSBox Staging** – Native Apple Silicon support
- 64-bit dynamic recompilation on ARM[^ref-11]

**CrossOver** (v26.3.0, July 2026) – For Windows Sierra games
- CrossOver 26 is based on Wine 11.0 and added UI updates for macOS Tahoe[^ref-26]
- Runs Windows programs on macOS without Windows itself
- Apple says Rosetta, which runs Intel apps on Apple Silicon, is available up to macOS 27; from macOS 28 it will work only for "certain older, unmaintained games".[^ref-52]
- [CrossOver compatibility database](https://www.codeweavers.com/compatibility)

**Boxer** – macOS-native DOSBox wrapper
- The original Boxer is a 32-bit app,[^ref-53] so it does not run on macOS 10.15 or later;[^ref-27] its last release was in February 2016[^ref-54] and it has had no commits since 2019[^ref-31]
- Use the MaddTheSane fork on GitHub instead: it offers beta builds with Apple Silicon support, the latest from April 2022[^ref-28]
- Games are added by dragging and dropping them onto Boxer[^ref-43]

### macOS-Specific Issues
- **Gatekeeper**: In macOS 15 Sequoia and later, Control-click no longer overrides Gatekeeper for software that isn't signed correctly or notarized.[^ref-32] Try to open the app first, then open System Settings → Privacy & Security, scroll down and click **Open Anyway**.[^ref-33] On macOS 14 Sonoma and earlier, Control-click the app in the Finder and choose Open from the shortcut menu.[^ref-34]
- **32-bit apps**: These no longer run on macOS 10.15 or later, including any 32-bit Mac port of a Sierra game; use ScummVM or DOSBox[^ref-27]

### Classic Mac Games (68k/PPC)
For original Macintosh Sierra games:
- **Basilisk II** – open-source 68k Macintosh emulator[^ref-44]
- **SheepShaver** – open-source PowerMac emulator[^ref-45]

## AGI/SCI Adventures
- Use ScummVM for *King's Quest* (except *Mask of Eternity*), *Space Quest*, *Leisure Suit Larry*, *Police Quest*, *Quest for Glory* (except *Quest for Glory V*), and *Gabriel Knight 1–2*;[^ref-1] its releases include fixes for the original games' script bugs.[^ref-4]
- If you prefer DOSBox, SierraHelp links to NewRisingSun's fan-made timer-bug patches and offers DOSBox installers for Windows.[^ref-19][^ref-18]
- For CD-based SCI32 titles, SierraHelp's installers set up CD-less play: the *Torin's Passage* and *Shivers* installers copy the entire game to the hard drive, and the *Phantasmagoria* installers use Enrico Rolfi's UniSCI tool.[^ref-18]

## Dynamix Sims & 3-D Ultra
- *Aces*/*Red Baron* – SierraHelp hosts official updates for both series, including an *Aces over Europe* patch with new joystick drivers and a *Red Baron* (VGA) patch that improves joystick response on faster systems.[^ref-41][^ref-42]
- *Earthsiege / Starsiege* – SierraHelp hosts official Earthsiege and Starsiege updates, including a *Starsiege* Windows 2000 update.[^ref-40]
- *3-D Ultra* series – SierraHelp hosts the official updates (for example, *MiniGolf* 1.1 and *Pinball: Thrillride* 1.01).[^ref-36]

## Windows 95/98 Releases
- Many Windows 95 titles have 16-bit installers; see [[#Known Issues]] above.
- SierraHelp hosts the official updates for *Phantasmagoria: A Puzzle of Flesh* (including DOS support and a sound-driver update), *Lighthouse* (2.0/2.0a patches), *Torin's Passage* and *SWAT 3*.[^ref-21][^ref-23][^ref-22][^ref-20]

## References

[^ref-1]: [ScummVM – Compatibility list, 2026.4.0](https://www.scummvm.org/compatibility/2026.4.0/) – per-game ratings: AGI titles (including The Black Cauldron and Donald Duck's Playground) "Good" except KQ2 "Excellent"; GK2, Phantasmagoria 2 "Excellent"; PQ: SWAT, PQ4, SQ6, KQ7, Phantasmagoria, Lighthouse, DGDS games "Good"; QFG5, GK3, KQ8, SWAT 2/3, Shivers Two absent
[^ref-2]: [ScummVM – 2026.1.0 "Like a Version" is finally released (Jan 31, 2026)](https://www.scummvm.org/news/20260131/) – new version numbering, "more frequent releases", 12 new engines, "at least 194 titles", optional SDL3, Android/iOS upgrades
[^ref-3]: [ScummVM – 2.9.0 release news (Dec 22, 2024)](https://www.scummvm.org/news/20241222/) – Rise of the Dragon newly supported
[^ref-4]: [ScummVM – NEWS.md](https://github.com/scummvm/scummvm/blob/master/NEWS.md) – release dates for 2.9.0, 2.9.1, 2026.1.0–2026.4.0; 2026.1.0 "Added support for The Adventures of Willy Beamish… Heart of China"; 2026.1.0 SCI fixes ("Fixed PHANT1 losing save files", "Fixed PQ2 phone when dialing wrong numbers", "Fixed script bugs in ECO1, LSL6, PEPPER") and AGI/ADL "Added Text-to-Speech support"; 2.9.1 SCI fixes
[^ref-5]: [ScummVM – 2026.2.0 "Railmonicon" (Mar 28, 2026)](https://www.scummvm.org/news/20260328/) – "Three months have passed since the last release… with our new release approach"
[^ref-6]: [ScummVM – 2026.4.0 "Never-slop" (Oct 2026)](https://www.scummvm.org/news/20261011/) – release announcement, October 11, 2026; "we continue to follow our new release cadence"
[^ref-7]: [ScummVM – Downloads](https://www.scummvm.org/downloads/) – "The latest STABLE release of ScummVM is 2026.4.0"; "macOS 10.13+ for Intel and Apple Silicon"; Flatpak package on flathub.org; daily builds
[^ref-8]: [ScummVM source – engines/sci/detection_tables.h](https://github.com/scummvm/scummvm/blob/master/engines/sci/detection_tables.h) – "Shivers 2 doesn't contain SCI scripts… classifies Shivers 2 as 'not SCI'"; marked GAME_NOT_IMPLEMENTED
[^ref-9]: [Wikipedia – Adventure Game Interpreter](https://en.wikipedia.org/wiki/Adventure_Game_Interpreter) – used "in 14 of their games between 1984 and 1989"
[^ref-10]: [Wikipedia – Sierra Creative Interpreter](https://en.wikipedia.org/wiki/Sierra_Creative_Interpreter) – introduced 1988 (King's Quest IV); latest release 1996 (SCI3)
[^ref-11]: [DOSBox Staging – Home](https://www.dosbox-staging.org/) – "Integrated Roland MT-32 emulation", "Built-in FluidSynth MIDI synth", "zero-config CRT emulation", "64-bit dynamic recompilation… (ARM & x64)", "Advanced built-in mouse driver"
[^ref-12]: [Flathub – ScummVM](https://flathub.org/apps/org.scummvm.ScummVM) – Flatpak ID org.scummvm.ScummVM
[^ref-13]: [Flathub – DOSBox Staging](https://flathub.org/apps/io.github.dosbox-staging) – Flatpak ID io.github.dosbox-staging
[^ref-14]: [EmuDeck – Supported emulators (SteamOS)](https://emudeck.github.io/emulators/steamos/supported-emulators/) – ScummVM listed
[^ref-15]: [RetroDECK Wiki – RetroArch general guide](https://retrodeck.readthedocs.io/en/latest/wiki_multi_emulator_guides/retroarch/retroarch-guide/) – DOS system mapped to the DOSBox Pure core
[^ref-17]: [Steam Deck – Tech specs](https://www.steamdeck.com/en/tech) – display 1280 x 800
[^ref-18]: [SierraHelp – New Sierra Installers](https://sierrahelp.com/Patches-Updates/NewSierraInstallers.html) – installers set games up in DOSBox from a Windows shortcut; download DOSBox if missing; check online for current DOSBox/ScummVM; antivirus false positives noted
[^ref-19]: [SierraHelp – New Timer Bug Updates](https://sierrahelp.com/Patches-Updates/NewTimerBugUpdates.html) – "fan made patches that fix these bugs, most notably from NewRisingSun"
[^ref-20]: [SierraHelp – Sierra Game Updates index](https://sierrahelp.com/Patches-Updates/Patches-Updates.html) – entries for 3-D Ultra, Aces, Red Baron, Phantasmagoria, Lighthouse, SWAT, Torin's Passage; no Shivers, Hunter Hunted or CyberGladiators entry
[^ref-21]: [SierraHelp – Phantasmagoria Updates](https://sierrahelp.com/Patches-Updates/Patches-Updates-Games/PhantasmagoriaSeriesUpdates.html) – Phantasmagoria II DOS support patches and sound driver update
[^ref-22]: [SierraHelp – SWAT Updates](https://sierrahelp.com/Patches-Updates/Patches-Updates-Games/SWATUpdates.html) – SWAT 3 patches and data updaters
[^ref-23]: [SierraHelp – Lighthouse Patches](https://sierrahelp.com/Patches-Updates/Patches-Updates-Games/LighthouseUpdates.html) – Lighthouse 2.0 and 2.0a patches
[^ref-24]: [otya128/winevdm – README](https://github.com/otya128/winevdm) – "16-bit Windows (Windows 1.x, 2.x, 3.0, 3.1, etc.) on 64-bit Windows… a 16-bit Windows emulator, ported to 64-bit Windows"
[^ref-25]: [dgVoodoo2 – GitHub releases](https://github.com/dege-diosg/dgVoodoo2/releases) – latest release v2.87.8 (Dec 18, 2026); [project site](http://dege.freeweb.hu/dgVoodoo2/): "implementation of old graphics API's for Windows 7 and later"
[^ref-26]: [CodeWeavers – CrossOver Change Log](https://www.codeweavers.com/crossover/changelog) – 26.3.0 (July 21, 2026); CrossOver 26 "includes Wine 11.0… UI updates for macOS Tahoe"
[^ref-27]: [Apple Support – 32-bit app compatibility with macOS](https://support.apple.com/en-us/103076) – "Starting with macOS Catalina 10.15, 32-bit apps are no longer compatible with macOS"
[^ref-28]: [MaddTheSane/Boxer – Releases](https://github.com/MaddTheSane/Boxer/releases) – "This is a beta release that adds Apple Silicon support" (AS-beta-4.1, Apr 2022)
[^ref-29]: [QuestForMoreGlory.com – news box (archived Mar 22, 2024)](https://web.archive.org/web/20240322150642if_/http://www.questformoreglory.com/sections/menu-textbox7.html) – "Collector's New Quest for Glory Installers… Quest for Glory V Patches x64-bit… Our Downloads Section… Our Game Help Section"
[^ref-31]: [alinebee/Boxer – GitHub](https://github.com/alinebee/Boxer) – original Boxer repository; [commit history](https://github.com/alinebee/Boxer/commits/64bit/master): last commit Aug 7, 2019 on the 64bit/master branch (master's last commit is Mar 18, 2017)
[^ref-32]: [Apple Developer – Updates to runtime protection in macOS Sequoia (Aug 6, 2024)](https://developer.apple.com/news/?id=saqachfa) – "In macOS Sequoia, users will no longer be able to Control-click to override Gatekeeper… They'll need to visit System Settings > Privacy & Security"
[^ref-33]: [Apple Support – Safely open apps on your Mac](https://support.apple.com/en-us/102445) – "After you've tried to open the app… Open System Settings. Click Privacy & Security, scroll down, and click the Open Anyway button"
[^ref-34]: [Apple – macOS Sonoma User Guide: Open a Mac app from an unidentified developer](https://support.apple.com/guide/mac-help/open-a-mac-app-from-an-unknown-developer-mh40616/14.0/mac/14.0) – "Control-click the app icon, then choose Open from the shortcut menu"; the macOS Ventura 13 edition gives the same steps
[^ref-35]: [ScummVM Documentation – Graphics settings](https://docs.scummvm.org/en/latest/settings/graphics.html) – "Stretch mode: Changes the way the game is displayed in relation to the window or screen size"; [ScummVM source – opengl-graphics.cpp](https://github.com/scummvm/scummvm/blob/master/backends/graphics/opengl/opengl-graphics.cpp): modes "Center", "Pixel-perfect scaling", "Even pixels scaling", "Fit to window", "Stretch to window", "Fit to window (4:3)"; default STRETCH_FIT
[^ref-36]: [SierraHelp – 3-D Ultra Series Updates](https://sierrahelp.com/Patches-Updates/Patches-Updates-Games/3-DUltraSeriesUpdates.html) – MGPAT11 "will officially update 3-D Ultra Minigolf, v1.0 to version 1.1"; Pinball: Thrillride 1.00 to 1.01 update
[^ref-40]: [SierraHelp – Earthsiege/Starsiege/Tribes Updates](https://sierrahelp.com/Patches-Updates/Patches-Updates-Games/MetaltechUpdates.html) – "Starsiege Windows 2000 Update… fixes problems with the Starsiege install on Windows 2000 machines"
[^ref-41]: [SierraHelp – Aces Series Updates](https://sierrahelp.com/Patches-Updates/Patches-Updates-Games/AcesSeriesUpdates.html) – Aces over Europe update "also includes new joystick drivers which should help joystick control on faster systems"
[^ref-42]: [SierraHelp – Red Baron Series Updates](https://sierrahelp.com/Patches-Updates/Patches-Updates-Games/RedBaronSeriesUpdates.html) – Red Baron patch "Improves joystick response in Red Baron (VGA version only!) on faster systems"
[^ref-43]: [Boxer – official site](http://boxerapp.com/) – "just drag-drop your games onto Boxer, and you'll be playing in minutes"
[^ref-44]: [Basilisk II – official home page](https://basilisk.cebix.net) – "Basilisk II is an Open Source 68k Macintosh emulator"
[^ref-45]: [SheepShaver – official home page](https://sheepshaver.cebix.net) – "An Open Source PowerMac Emulator"
[^ref-46]: [GOG.com – Police Quest Collection](https://www.gog.com/en/game/police_quest_collection) – Changelog (20 February 2026): "Police Quest 1, 2, 3, 4: Switched emulation from DOSBox to ScummVM. Added Cloud Saves support."
[^ref-47]: [GOG.com – Gabriel Knight: Sins of the Fathers](https://www.gog.com/en/game/gabriel_knight_sins_of_the_fathers) – v2 changelog (29 October 2026): "Added the Windows version running on ScummVM with its own tuned configuration, booting in SVGA mode"; DOS version stays on DOSBox
[^ref-48]: [SpaceQuest.Net](https://spacequest.net/) – "tribute to Space Quest"; sections for news, message board and links to other fansites
[^ref-49]: [9to5Mac – Apple confirms macOS 27 Golden Gate launch date: September 14 (Sep 9, 2026)](https://9to5mac.com/2026/09/09/apple-confirms-macos-27-golden-gate-launch-date-september-14/) – macOS 27 Golden Gate "will launch on September 14"
[^ref-50]: [DOSBox Staging – GitHub releases](https://github.com/dosbox-staging/dosbox-staging/releases) – v0.83.1 marked "Latest", published 2026-11-14 (v0.83.0 was 2026-08-27)
[^ref-51]: [Microsoft Learn – 64-bit versions of Windows don't support 16-bit components, 16-bit processes, or 16-bit applications](https://learn.microsoft.com/en-us/troubleshoot/windows-client/application-management/x64-windows-not-support-16-bit-programs) – "The x64-based versions of Windows don't support 16-bit programs, 16-bit processes, or 16-bit components."
[^ref-52]: [Apple Support – Using Intel-based apps on a Mac with Apple silicon](https://support.apple.com/en-us/102527) – Rosetta "is available for any Mac with Apple silicon using macOS 27 or earlier"; limited from macOS 28
[^ref-53]: [alinebee/Boxer – README](https://github.com/alinebee/Boxer) – "Boxer currently does not compile for 64-bit because DOSBox is not fully 64-bit compatible"
[^ref-54]: [alinebee/Boxer – Releases](https://github.com/alinebee/Boxer/releases) – v1.4.0, February 16, 2016

## See Also
- [[ScummVM]]
- [[Buying Guide]]
- [[Sierra Creative Interpreter]]
- [[Adventure Game Interpreter]]
- [[Playing Sierra Games Today]]
- [[Platform Guide]]
- [[Engine Index]]
[^ref-55]: [ScummVM Wiki – AGI](https://wiki.scummvm.org/index.php/AGI) – lists the 14 games, *King's Quest* (1984) to *Manhunter 2* (1989)
[^ref-56]: [GOG.com – King's Quest 1+2+3](https://www.gog.com/en/game/kings_quest_1_2_3) – "This game is powered by ScummVM"
[^ref-57]: [GOG.com – King's Quest 4+5+6](https://www.gog.com/en/game/kings_quest_4_5_6) – "This game is powered by ScummVM"
[^ref-58]: [GOG.com – Space Quest 1+2+3](https://www.gog.com/en/game/space_quest_1_2_3) – "This game is powered by ScummVM"; changelog (20 February 2026): "Updated ScummVM to version 2026.1.0. Space Quest 1: Added VGA version of the game"
[^ref-59]: [GOG.com – Space Quest 4+5+6](https://www.gog.com/en/game/space_quest_4_5_6) – "This game is powered by ScummVM"
[^ref-60]: [GOG.com – Gabriel Knight 2: The Beast Within](https://www.gog.com/en/game/gabriel_knight_2_the_beast_within) – "This game is powered by ScummVM"
[^ref-61]: [GOG.com – Phantasmagoria](https://www.gog.com/en/game/phantasmagoria) – "This game is powered by ScummVM"
[^ref-62]: [GOG.com – Quest for Glory](https://www.gog.com/en/game/quest_for_glory) – "This game is powered by DOSBox"
[^ref-63]: [Julius – GitHub](https://github.com/bvschaik/julius) – "open-source version of Caesar 3, with the same logic as the original, but with some UI enhancements"; "will not run without the original Caesar 3 files"
[^ref-64]: [Augustus – GitHub](https://github.com/Keriew/augustus) – "requires the original assets (graphics, sounds, etc) from Caesar 3 to run"
[^ref-65]: [Akhenaten – GitHub](https://github.com/dalerank/Akhenaten) – "Status: work in progress. The early campaign missions play without major issues"; "You need the original game data"
[^ref-66]: [ScummVM Wiki – AGI](https://wiki.scummvm.org/index.php/AGI) – "PreAGI": "several games that used some parts of this engine, before it was mature enough"
