---
layout: docs
redirect_from:
  - /docs/3/portable/
title: Portable mode
---

# Portable mode

In portable mode, FS-UAE and FS-UAE Launcher keep everything in one folder: the programs, and your settings, configurations, Kickstart ROMs and other files. You can move the folder around, for example on a USB drive, and use it on other computers.

## Setting it up

1. Extract the portable versions of FS-UAE and FS-UAE Launcher (the `.zip` archives for Windows, the `.tar.xz` archives for Linux) into the same folder, so that the `FS-UAE` and `FS-UAE-Launcher` folders are side by side.
2. Create an empty file named `Portable.ini` in that folder. The archives do not include one.

The folder then looks like this:

```
My FS-UAE/
    FS-UAE/
    FS-UAE-Launcher/
    Portable.ini
```

FS-UAE and FS-UAE Launcher create their folders (Configurations, Kickstarts and so on) next to `Portable.ini` when they start. Without `Portable.ini`, they keep your files in `Documents/FS-UAE`, as an installed version does, wherever you extracted them.

## How FS-UAE finds the portable folder

FS-UAE runs in portable mode when there is a file named `Portable.ini` in the folder of the FS-UAE executable or in any folder above it; the closest one counts, and its contents do not matter. The folder `Portable.ini` is in is the base directory, with the usual folders in it (see [Paths and directories](/docs/3/paths-and-directories/)), unless the [base_dir](/docs/3/options/base_dir/) option or the `FS_UAE_BASE_DIR` environment variable chooses another one. FS-UAE Launcher looks for `Portable.ini` the same way, so in the same portable folder both use it.

Since any `Portable.ini` counts, also one in a folder above FS-UAE, a `Portable.ini` that another program put there (at the top of a USB drive, say) turns portable mode on, with that folder as the base directory. Remove it, or move FS-UAE out from under it, if that is not what you want.

## Upgrading

To upgrade, extract the new versions on top of the old ones. `Portable.ini` and your own files are not in the archives, so they are kept.

Files from the old version that the new one no longer has are left behind. To upgrade cleanly, delete the `FS-UAE` and `FS-UAE-Launcher` folders first, and then extract the new versions: your own files are in the other folders.

## Several operating systems

You can combine the portable versions for all supported operating systems and CPU architectures in one portable folder: extract each one you want on top of the others. Each has its own folder for the programs (such as `FS-UAE/Windows/x86-64` and `FS-UAE/Linux/x86-64`), and they share your files.

Some files are shared by the versions too, so when you upgrade, upgrade every version you use at the same time.

## Temporary files

In portable mode, FS-UAE and FS-UAE Launcher still keep temporary files in the system's temporary folder. That is the only place outside the portable folder they write to, apart from floppy, CD-ROM and hard drive images you use from outside it.
