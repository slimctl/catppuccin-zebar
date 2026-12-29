# catppuccin-zebar

A [Catppuccin](https://catppuccin.com) top bar for [Zebar](https://github.com/glzr-io/zebar) and
[GlazeWM](https://github.com/glzr-io/glazewm) on Windows. This is a community project, not an
official Catppuccin port.

**Latte**

![The bar in Latte](docs/latte.png)

**Frappé**

![The bar in Frappé](docs/frappe.png)

**Macchiato**

![The bar in Macchiato](docs/macchiato.png)

**Mocha**

![The bar in Mocha](docs/mocha.png)

With accent colored icons, in blue, green, peach and pink (14 accents to choose from):

![Blue accent](docs/accent-blue.png)

![Green accent](docs/accent-green.png)

![Peach accent](docs/accent-peach.png)

![Pink accent](docs/accent-pink.png)

CPU, memory, disk and WSL can be named with text instead of icons:

![The bar with text stats](docs/stats-text.png)

Network speeds can be stacked, download above upload:

![The bar with stacked network speeds](docs/stacked-speeds.png)

Click an item for its details:

<p align="center">
  <img src="docs/hover-calendar.png" alt="Calendar" width="270">
  <img src="docs/hover-network.png" alt="Network details" width="270">
  <img src="docs/hover-wsl.png" alt="WSL details" width="270">
</p>

Choose the theme, and which widgets and parts to show:

<p align="center">
  <img src="docs/settings.png" alt="Theme settings" width="520">
  <img src="docs/widgets-open.png" alt="Widget settings" width="230">
</p>

<sub>Screenshots use demo data.</sub>

## Features

- **Window manager:** GlazeWM workspaces and tiling direction
- **Media:** now playing with progress, play, pause and skip
- **Time and weather:** clock with a calendar and your own date and time format, weather with a forecast, for your location or a chosen city
- **System:** network speed, Bluetooth devices, volume, keyboard layout, CPU, memory, disk and
  battery, with details on click
- **WSL:** which distributions run, their memory and disk use, and a button to open a terminal
- **Settings:** show or hide each widget, all four flavors, accent color, colorful or accent icons,
  icons or text for the stats, stacked network speeds, filled or transparent background, and any
  installed font (JetBrains Mono Nerd Font by default, if you have it)

Hidden widgets don't collect data.

## Requirements

- Windows with [Zebar](https://github.com/glzr-io/zebar/releases) 3.x
- [GlazeWM](https://github.com/glzr-io/glazewm/releases) for the workspaces and tiling direction

## Install

The bar is in beta.

1. Download the zip from [Releases](https://github.com/slimctl/catppuccin-zebar/releases).
2. Unzip it into `%USERPROFILE%\.glzr\zebar\catppuccin-zebar`.

Restart Zebar. To open the bar every time Zebar starts, add it to
`%USERPROFILE%\.glzr\zebar\settings.json`:

```json
{
  "startupConfigs": [{ "pack": "catppuccin-zebar", "widget": "bar", "preset": "default" }]
}
```

The bar is 40 pixels high. Set GlazeWM's `gaps.outer_gap.top` so windows don't cover it.

## Development

Development runs in WSL, with Zebar on the Windows host, and needs
[Node.js](https://nodejs.org) 22.12 or newer.

```sh
npm ci
npm run dev               # live reload inside Zebar
npm run check             # lint, type check, tests and build
npm run install:windows   # build and copy into your Zebar folder
```

Restart Zebar after changing `zpack.json`.

## Permissions

Zebar lets a widget run only the commands listed in [`zpack.json`](zpack.json), matched from start
to end. These are all of them:

| Program          | What it does                                                                                    | When                           |
| ---------------- | ----------------------------------------------------------------------------------------------- | ------------------------------ |
| `powershell.exe` | Lists connected Bluetooth devices and their battery ([script](src/zebar/scripts/bluetooth.ps1)) | Opening the Bluetooth panel    |
| `powershell.exe` | Adds up the memory used by Zebar ([script](src/zebar/scripts/footprint.ps1))                    | About tab, in `npm run dev`    |
| `powershell.exe` | Lists the installed fonts ([script](src/zebar/scripts/fonts.ps1))                               | Searching for a font           |
| `wt.exe`         | Opens a Windows Terminal window in a WSL distribution                                           | Open terminal button           |
| `powershell.exe` | Lists the apps that use the most memory ([script](src/zebar/scripts/memory.ps1))                | Opening the memory panel       |
| `wsl.exe`        | Lists distributions and which are running                                                       | Every 30 seconds               |
| `wsl.exe`        | Reads a running distribution's memory and disk use                                              | Opening the WSL panel          |
| `rundll32.exe`   | Opens Windows' Bluetooth or network settings                                                    | Settings buttons in the panels |
| `rundll32.exe`   | Opens this repository or its new issue page                                                     | Star and Feedback buttons      |
| `taskkill.exe`   | Force-closes Zebar, and nothing else                                                            | Exit Zebar button              |

Some security tools watch `powershell.exe` and `rundll32.exe`.

## Privacy

The bar has no tracking. It goes online for the weather and your public IP address (through Zebar),
and through [Open-Meteo](https://open-meteo.com) for the forecast when you open the weather panel, and
for city names while you search for one.

## Feedback

[Report a bug or suggest a feature](https://github.com/slimctl/catppuccin-zebar/issues/new/choose).

## License

[GPL-3.0](LICENSE)
