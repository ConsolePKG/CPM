---
'common': patch
'desktop': patch
'web': patch
---

Release new beta version

- fix: send one request at a time to the PS4, so Remote Pkg Installer no longer crashes on the second install
- fix: show the right hint for each install error code (0x80990088 already installed, 0x80990015 download task already exists)
- feat: remove a stale PS4 download task and retry the install automatically on 0x80990015
