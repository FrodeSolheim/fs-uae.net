---
# A plugin: its card on /plugins/ and its page, /plugins/capsimg/ (_layouts/plugin.html). The fields
# are described in docs/adr/0004-plugins-from-data.md.
title: CAPSImg
order: 1
category: Disk formats
version: 5.1.3
summary: Adds support for .ipf floppy images, the preservation format used for many original game disks.
tagline: .ipf images
short: Support for .ipf floppy images
compatibility: both
platforms: [Windows, macOS, Linux]
icon: disk
downloads:
  - platform: Windows
    arch: x86-64
    url: /files/CAPSImg/Stable/5.1.3/CAPSImg_5.1.3_Windows_x86-64.zip
  - platform: macOS
    arch: x86-64
    url: /files/CAPSImg/Stable/5.1.3/CAPSImg_5.1.3_macOS_x86-64.tar.xz
  - platform: macOS
    arch: ARM64
    url: /files/CAPSImg/Stable/5.1.3/CAPSImg_5.1.3_macOS_ARM64.tar.xz
  - platform: Linux
    arch: x86-64
    url: /files/CAPSImg/Stable/5.1.3/CAPSImg_5.1.3_Linux_x86-64.tar.xz
---

CAPSImg is the SPS Decoder Library from the Software Preservation Society, which reads IPF
(Interchangeable Preservation Format) floppy images. Many original game disks are preserved as IPF
images, with their copy protection intact, so they work as the original disks did.
