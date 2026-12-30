# CLEO Minimal GTA Trilogy Redux

A lightweight hotkey mod for GTA III, Vice City and San Andreas, supporting both the classic and Definitive Edition versions on PC.

## Installation

1. Install [CLEO Redux](https://github.com/cleolibrary/CLEO-Redux/releases) for your game (32-bit for Classic, 64-bit for Definitive Edition).
2. For classic San Andreas 1.0, install CLEO 4.4 or CLEO 5 as well.
3. Copy `cleo/minimal_hotkeys.js` into your game's CLEO folder.
4. For San Andreas: Definitive Edition only, also copy `cleo/sa_save_menu.s` into the same CLEO folder (requires CLEO Redux compiled-script support).
5. Remove any previous hotkey scripts that use the same keys and launch the game.

On Linux (Wine/Proton), use a native DLL override for your ASI loader if needed (`vorbisfile` for Classic or `version` for Definitive Edition, when using the default loader).

## Controls

| Key | Action |
| --- | --- |
| F5 | Open the save menu anywhere outside missions |
| F6 | Restore health and armor |
| F7 | Clear wanted level |
| F8 | Add $10,000 |

San Andreas: Definitive Edition opens the manual save menu through a small compiled helper on the game thread. No fixed delay, autosave or checkpoint save is used; the other games use their original save-menu command.

The mod uses game script commands rather than built-in cheat codes. Achievement behavior has not been verified. Back up your saves before use.

## Uninstallation

Delete `minimal_hotkeys.js` and, if installed, `sa_save_menu.s` from your game's CLEO folder.
