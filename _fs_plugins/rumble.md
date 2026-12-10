---
title: Rumble
order: 3
category: Game enhancement
version: "0.1"
summary: "Gamepad rumble at the action in games. First up: Turrican II, for shots, power lines, smart bombs and losing a life, with floppies and WHDLoad."
compatibility: fs5
min_version: 5.0.8
platforms: [Windows, macOS, Linux]
icon: gamepad
featured: true
released: 2026-12-09
requirements: Needs a gamepad with rumble
# A screenshot from OpenRetro (openretro.org/amiga/turrican-ii-the-final-fight), cropped to 16:9 and
# scaled up 4 times.
image: /assets/images/plugins/rumble-turrican-2.png
image_alt: "Turrican II: the player and a giant robot firing at each other"
# A Python plugin: one archive for every platform.
downloads:
  - platform: Windows, macOS and Linux
    url: https://files.fs-uae.net/plugins/Rumble/Rumble_0.1.zip
announcement: /2026/12/09/rumble-a-plugin-for-fs-uae-5/
---

Rumble makes your gamepad rumble at the action in games, with support for each game of its own.
The first is Turrican II: it rumbles when you are hit, fire the power lines or a smart bomb, and
when you lose a life, with the original floppies and with the WHDLoad version.

Its main purpose is to be a demonstration and a test bed for the Python plugin API in FS-UAE 5.0.8
and newer: Rumble is written in Python, and shows what a plugin can do with the API, such as
following what happens in a game and rumbling the gamepad.

It needs FS-UAE 5.0.8 alpha or later, and a gamepad that can rumble.
