---
layout: docs
title: Log files
---

# Log files

Using FS-UAE 3? [Log files for FS-UAE 3 →](/docs/3/log-files/)

FS-UAE logs what it does to a log file, `FS-UAE-5.log.txt`, which can help when investigating a
problem.

## Where it is

The log file is in the `Logs` folder in FS-UAE's base folder. Settings in the dock, then Folders,
shows where it is, with a button that opens it. Unless you have chosen another base folder, it is:

- Windows: `C:\Users\<username>\AppData\Roaming\FS-UAE\Logs`
- macOS: `/Users/<username>/Library/Application Support/FS-UAE/Logs`
- Linux: `~/.local/share/FS-UAE/Logs`

The log file is written anew at each start. The log of the run before is kept as
`FS-UAE-5.previous.log.txt`, so the log of a run that went wrong is still there after the next
start.

## After a crash

When FS-UAE has crashed, it says so the next time you start it, in the **FS-UAE crashed** window.
**Show log** opens the crashed run's log, which FS-UAE keeps in the `Crash reports` folder in the
`Logs` folder.

## Including the log when reporting a problem

When you report a problem, you may be asked for the log, to help find the cause. Quit FS-UAE before
attaching it, so that it is complete, and attach the log of the run where the problem happened:
`FS-UAE-5.log.txt` if it was the last run, `FS-UAE-5.previous.log.txt` if you have started FS-UAE
again since, or the crashed run's log from the `Crash reports` folder.

If you report the problem on the
[English Amiga Board forum](https://eab.abime.net/forumdisplay.php?f=122), attach the log to your
post. If you are asked to send the log by e-mail, send it to
[frode@fs-uae.net](mailto:frode@fs-uae.net).
