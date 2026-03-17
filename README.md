# SplitSync

Synchronize scrolling across side-by-side tabs in Chrome's native Split View.

## Features
- **One-Click Control**: Toggle synchronization for the entire window by simply clicking the extension icon.
- **Privacy First**: Requires NO `storage` permission. No data is stored between sessions.
- **Always-Ready**: Sync is enabled by default as soon as a Split View is detected.
- **Lightweight & Fast**: Zero dependencies, optimized for instant relay.

## Installation
1. Download or clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the extension folder.

## How to Use
1. Arrange two tabs side-by-side using Chrome's native split view or manually.
2. **Automatic Sync**: Scrolling will synchronize automatically!

## Controls
- **Toggle Sync**: Click the SplitSync icon in the toolbar to disable/enable sync for the current window.
  - **"OFF" badge**: Sync is disabled.
  - **No badge**: Sync is active.

## Permissions
- `tabs`: To identify when tabs are in a split view.
- `host_permissions (<all_urls>)`: To synchronize scrolling across the pages you are viewing.

