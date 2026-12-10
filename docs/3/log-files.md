---
layout: docs
title: Log files
---

# Log files

Using FS-UAE 5? [Log files for FS-UAE 5 →](/docs/5/log-files/)

FS-UAE and FS-UAE Launcher log some information to log files, which can help when investigating a
problem: `fs-uae.log.txt` and `fs-uae-launcher.log.txt`.

## Where they are

The location may vary slightly from system to system:

- The log files are generally in `(My) Documents/FS-UAE/Cache/Logs`.
- If you use the portable version, they are in `Cache/Logs` in the portable folder.
- On Linux, you may also find them in `~/FS-UAE/Cache/Logs` if `XDG_DOCUMENTS_DIR` is not set.

## Including log files when reporting a problem

When you report a problem with FS-UAE or FS-UAE Launcher, you may be asked for the log files, to
help find the cause (or clear up misunderstandings). Some important things to consider:

- Quit FS-UAE and FS-UAE Launcher before attaching the log files. If not, the log files may be
  incomplete.
- The log files are written anew each time you start the program, so make sure the problem happened
  in the last run.

If you report the problem on the
[English Amiga Board forum](https://eab.abime.net/forumdisplay.php?f=122), attach the log files to
your post. If you are asked to send log files by e-mail, send them to
[frode@fs-uae.net](mailto:frode@fs-uae.net).
