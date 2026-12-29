# Changelog

All notable changes to this project are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project uses
[Semantic Versioning](https://semver.org). While the version starts with `0.`, settings and
behavior can still change.

## [Unreleased]

### Added

- A forecast for the next four days when you hover the weather.
- A **Stacked speeds** switch under Widgets, Network puts download above upload, which also
  shows them on narrow screens.
- A **Stats** choice under Theme names CPU, memory, disk and WSL with small text instead of icons.
- Each panel shows its item's icon next to the title.
- The ring around a button reached with the keyboard is the accent color instead of white.
- The filled background has a thin line along the bottom, so that it stands out from windows.
- Highlights keep the same small distance from the edge of their pill on every side.
- JetBrains Mono Nerd Font is the default font when it is installed.
- The memory panel shows the three apps that use the most memory.
- An "Open terminal" button in the WSL panel. Below 1536 pixels the bar shows the WSL icon without
  the name.
- Your own date and time format, under Widgets, Date and time (before: Clock).
- Below 1536 pixels, the keyboard shows its icon only, with the layout in a panel.

### Fixed

- Panels open centered under their item instead of hanging to its left.
- The right side no longer covers the clock on narrower screens: the middle moves over, and
  network speeds show only in the panel below 1536 pixels. Long song titles are cut sooner
  below 1360 pixels, and below 1536 the network icon can't be switched off.

### Changed

- The About tab shows the bar's memory use only while developing it, in `npm run dev`.
- Panels open on click instead of hover, and while one is open, pointing at another item switches
  to it. Network and Bluetooth settings and mute are buttons in their panels; icons no longer do
  something else when clicked.
- Hovering or opening an item highlights all of it, not only its icon.
- CPU, memory and disk have their own group. Network, Bluetooth, keyboard, volume and battery
  follow it in the corner, as in the Windows and Mac system areas.
- Network speeds keep a fixed width, so that nothing shifts when they change.
- A widget's parts are switched on and off with switches instead of pill buttons, and are dimmed
  while their widget is hidden.
- The widget list follows the order of the bar, and says "Now playing" and "Memory".
- Larger click targets for the widget switches; widgets without parts also toggle by their name.

## [0.1.0-beta.1] - 2026-12-29

First beta: a Catppuccin top bar for Zebar 3.x and GlazeWM on Windows.

### Added

- GlazeWM workspaces and tiling direction toggle.
- Now playing, with progress, time, play, pause and skip.
- Clock with a month calendar.
- Weather for your location or a chosen city, with an icon colored by type.
- Network speeds, VPN and IP addresses; click the icon for Windows' network settings.
- Connected Bluetooth devices and their battery; click the icon for Windows' Bluetooth settings.
- Volume with a slider and scroll control, and the keyboard layout.
- CPU, memory, disk space and battery, with details on hover and warning colors.
- WSL status, with memory and disk use of running distributions.
- Settings to show or hide each widget and its parts; hidden widgets don't collect data.
- Themes: all four Catppuccin flavors, accent color, colorful or accent icons, filled or
  transparent background, and any installed font.
- About tab with the version and the bar's memory use, a feedback button and an exit button.

[Unreleased]: https://github.com/slimctl/catppuccin-zebar/compare/v0.1.0-beta.1...HEAD
[0.1.0-beta.1]: https://github.com/slimctl/catppuccin-zebar/releases/tag/v0.1.0-beta.1
