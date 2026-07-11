# Pi ASCET UI Extension

A Pi package that replaces the default startup header with an animated VM header.

## Features

- VM ANSI logo with 3 second intro animation
- Spectral gradient palettes
- Startup rule animation that grows from zero and then settles
- Quiet startup mode for Pi's loaded-resource summary
- ASCET COPILOT terminal title with an agent activity spinner
- Real recent sessions in the startup panel
- Rotating startup tips and feedback copy
- Optional `ascet-spectrum-dark` theme

## Usage

Load directly from a local checkout:

```powershell
pi --extension C:\path\to\Pi-ascet-ui-extension
```

From a Pi source checkout:

```powershell
.\pi-test.ps1 --extension C:\path\to\Pi-ascet-ui-extension
```

Toggle the custom header in the TUI:

```text
/vm-header-off
/vm-header-on
```

## Package Layout

```text
extensions/
  index.ts
  AscetHeader.ts
  logo.ts
  recentSessions.ts
  tips.ts
themes/
  ascet-spectrum-dark.json
```
