---
layout: post
title: FS-UAE 5.0.8 alpha released
tags: [release, alpha]
description: "FS-UAE 5.0.8 is out, the biggest alpha so far: a new look, WHDLoad archives and Amiga Forever titles that run directly, a ROM manager, built-in MT-32 emulation, PPC emulation with QEMU 11, and much more."
---

FS-UAE 5.0.8 is out, and it is the biggest alpha release of FS-UAE 5 so far. It has a new look,
runs games straight from their WHDLoad archives, has a ROM manager and built-in MT-32 emulation, and
merges WinUAE 6.0.3.

It is still an alpha, though, and many features are still missing. Ironically, one of them is
loading `.fs-uae` configuration files, and saving a configuration is disabled for now. But FS-UAE 5
is improving rapidly.

## A new look

FS-UAE 5 has a new user interface, with light and dark themes and a new icon. F12 shows and hides
it: a dock, a session window with Reset, Pause and Stop, and a Settings window. Started without a
file, FS-UAE waits for you to drop a game or a disk on the window, or to choose Open in the dock.

## Run games directly

- **WHDLoad archives:** run a game's `.lha` archive directly, or drop it on the window. FS-UAE
  prepares WHDLoad and a configuration for it, on a cycle-exact A1200 with 8 MB fast memory, as
  FS-UAE Launcher did.
- **Amiga Forever titles:** open Amiga Forever's RP9 floppy titles, with the model, Kickstart,
  memory and drives they ask for.
- **Floppy images:** drop several floppy images at once (`.adf`, `.adz`, `.dms`, `.ipf`), and they
  open as one A500 configuration, with the disks in the swap list.
- **ROM manager:** the dock's ROMs tile shows which Kickstart and MT-32 ROMs are found or missing,
  and imports them from files, folders and zip archives. Amiga Forever's encrypted Kickstart ROMs
  are recognised. A configuration whose Kickstart ROM is missing starts with AROS instead, with a
  warning.

## Sound and emulation

- **MT-32 emulation:** built-in MT-32 and CM-32L emulation, and a choice of MIDI output for each
  configuration. WHDLoad archives named MT32 get the MT-32 emulation automatically.
- **WinUAE 6.0.3:** the emulation code is merged with WinUAE 6.0.3 and later changes.
- **JIT on ARM64:** the JIT compiler runs on ARM64, on Linux and on macOS with Apple silicon.
- **PowerPC:** PPC emulation with the new QEMU 11 based QEMU-UAE plugin. The AmigaOS 4.1 Final
  Edition install CD boots on a CyberStorm PPC.
- **Graphics cards:** the graphics cards that earlier FS-UAE 5 builds left out are now available,
  such as the Picasso IV, Retina, Voodoo 3 and the Matrox boards.
- **Timing and audio:** reworked frame timing, paced scanline by scanline as in FS-UAE 4, and
  reworked audio, which runs at your audio device's own rate.

## Also new

- High-DPI support.
- RetroArch GLSL shader presets, such as libretro's CRT shaders.
- A performance graph (Alt+O) with each frame's timing and the audio buffer.
- After a crash, FS-UAE shows what crashed at the next start, and can send a crash report, after
  asking you first.
- Small utilities in the workspace's menu: a clock, MultiView for IFF pictures and Amiga icons,
  and an ADF viewer.
- Python plugins, with a provisional plugin API. The first plugin is [Rumble](/plugins/rumble/),
  which makes your gamepad rumble in Turrican II.

## Good to know

- FS-UAE 5 keeps its files in its own data folder. To use the folder you use with FS-UAE 3 and
  FS-UAE Launcher instead, choose it on the Folders page in Settings.
- FS-UAE 5 needs OpenGL 2.1.
- The log file is now `FS-UAE-5.log.txt`; see [log files](/logging/) for where to find it.

## Download

Builds for Windows, macOS and Linux (also ARM64, such as the Raspberry Pi) are on the
[GitHub release page](https://github.com/FrodeSolheim/fs-uae/releases/tag/v5.0.8), and the full
list of changes is in the
[changelog](https://github.com/FrodeSolheim/fs-uae/blob/v5.0.8/od-fs/CHANGELOG.md).

Questions, bug reports and other feedback are welcome on the
[support.FS-UAE forum](https://eab.abime.net/forumdisplay.php?f=122) on the English Amiga Board.
FS-UAE 3.2.35 is still the stable version, from the [download page](/download/).
