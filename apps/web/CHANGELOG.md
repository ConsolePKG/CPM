# web

## 1.0.0-beta.10

### Patch Changes

- Release new beta version

  - fix: give install requests a 2 minute timeout, so a slow install no longer lets the next request reach the PS4 while it is still busy

- Updated dependencies
  - common@1.0.0-beta.10

## 1.0.0-beta.9

### Patch Changes

- Release new beta version

  - fix: send one request at a time to the PS4, so Remote Pkg Installer no longer crashes on the second install
  - fix: show the right hint for each install error code (0x80990088 already installed, 0x80990015 download task already exists)
  - feat: remove a stale PS4 download task and retry the install automatically on 0x80990015

- Updated dependencies
  - common@1.0.0-beta.9

## 1.0.0-beta.8

### Patch Changes

- Release new beta version

  - feat: support recursive query and recursive query
  - feat: allow user to select local binding interface (thanks @LBRDan)
  - feat: ui improve
  - fix(linux): packageName and icon is not correct
  - refactor: adjust the types for pkg category

  **PS** When aggregation mode is enabled, the patch and addon files are automatically associated with base file and not displayed in the list, you can view them in the detail page. It is better to use with file server's recursive query mode

- Updated dependencies
  - common@1.0.0-beta.8

## 1.0.0-beta.7

### Patch Changes

- Release new beta version

  - feat: new UI
  - feat: support show pkg icon and paramSfo data
  - feat: support test ps4 host connect
  - feat: add settings page
  - feat: more friendly error message alert
  - feat: support check version update

- Updated dependencies
  - common@1.0.0-beta.7

## 1.0.0-beta.6

### Patch Changes

- Release new beta version

  - feat: support add static file server on web
  - fix: files get error on Windows #3
  - refactor: use default title bar on Windows

- Updated dependencies
  - common@1.0.0-beta.6

## 1.0.0-beta.5

### Patch Changes

- Release new beta version

  - fix: app can't be closed on MacOS

- Updated dependencies
  - common@1.0.0-beta.5

## 1.0.0-beta.4

### Patch Changes

- Release new beta version

  - fix: send install task error when pkg in loocal sub path

- Updated dependencies
  - common@1.0.0-beta.4

## 1.0.0-beta.3

### Patch Changes

- Release new beta version

  - Use static file server replace WebDAV server in local to solve slow transfer problems
  - Add installed successful notification
  - Sorting the file list

- Updated dependencies
  - common@1.0.0-beta.3

## 1.0.0-beta.2

### Patch Changes

- Bugfix:

  1. Window can't be close on Windows

- Updated dependencies
  - common@1.0.0-beta.2

## 1.0.0-beta.1

### Patch Changes

- Relase beta.1
- Updated dependencies
  - common@1.0.0-beta.1
