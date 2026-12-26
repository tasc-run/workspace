# Tasc identity

The wordmark uses Helvetica Neue Bold with optical spacing and a round stop. Each adjacent letter has at least 20 units of horizontal separation at 1000 units per em. The circular stop sits beside the curve of the c.

The symbol pairs a lowercase t with a 110-unit circular stop aligned to the flat end of the foot. A rounded 16-unit square frames the pair. Its optical centre sits slightly right of the geometric centre to compensate for the vertical stem. The avatar keeps a 64-pixel safe area on a 512-pixel canvas.

Use `symbol.svg` on paper, `symbol-inverted.svg` on ink and `symbol-mono.svg` for one-colour output. The PNG avatars include their own opaque background. Check `avatar-16.png` at native size. These are digital previews. Embedded legibility still requires a physical display check.

The brand strings are stored as paths in `outlines.json`. To regenerate them on macOS with a licensed local copy of Helvetica Neue Bold, run `swift outline.swift HelveticaNeue-Bold > outlines.new.json`, compare the result, then replace `outlines.json` if intended. No font files are included. Run `pnpm github:assets` from Workspace to render the full set. The preview typeface defaults to Arial Bold on macOS. Set `TASC_PREVIEW_FONT` to an installed bold sans-serif font file on other systems.

## Shared controls

The [component map](https://github.com/tasc-run/core/tree/main/src/ui) pairs the eleven native controls with their Astro equivalents. Run `pnpm ui:sync` here after editing Core’s UI metrics, theme or terminal layouts. This updates the firmware header, Web CSS, text sizes and arrow artwork. Run `pnpm check` to detect drift. Use the [interactive preview](https://docs.tasc.run/#note-preview) to check contrast, type size and the 512-byte Notes budget.

## Declarative app views

[Core](https://github.com/tasc-run/core/tree/main/src/ui) declares the system and built-in app screens in `src/ui/screens.tsx`. This includes the Notes editor, Timer countdown, Organizer sheets and notification overlays. The build produces `firmware/main/ui_screens.h`. Firmware and the WebAssembly simulator share the native renderer. The public website uses Astro components.

Run `node --test simulator/wasm/screens.test.ts` from Core to compare complete monochrome frames at all four text sizes. The [screen tests](https://github.com/tasc-run/core/blob/main/simulator/wasm/screens.test.ts) exercise screen states, control focus, Italian labels and reminders against the checked-in renderer.

The [Calculator example](https://github.com/tasc-run/core/blob/main/examples/calculator/ui.tsx) declares two text bindings and a grid of up to 20 buttons inside a stack. The [experimental SDK](https://ui.tasc.run/#sdk) compiles this fixed TSX structure into the WebAssembly app. The host handles layout, input, focus and rendering. The guest compiler accepts this subset of the broader design system.

Compare [Calculator’s HTML controls and native display](https://ui.tasc.run/) or [run the package in System Core](https://sim.tasc.run/core/?app=calculator). More flexible guest layouts and physical e-paper measurements remain on the [roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md#milestones).

## Tasc Terminal

The [Core simulator](https://sim.tasc.run/core/) and firmware use one monospace face and type scale throughout the system. Open **Home → Settings** for 12, 14, 15 (default) or 17 px and System, Light or Dark. Titles are one step larger, captions stay at least 12 px and actions use the body size. **Device & display** shows the simulated model’s available features and adjusts the scale of the whole device.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="terminal/system-dark.png">
  <img src="terminal/system-light.png" alt="Home, Status, About and Notes at 15 pixels with the same title, labels, menu and controls.">
</picture>

Compare all four sizes on Home in [light](terminal/home-light.png) or [dark](terminal/home-dark.png) mode. These native-resolution captures from [System Core](https://github.com/tasc-run/core/tree/0dc1f8cb646381498b8e76ea5218d34dc0329a35/firmware/fonts) predate the Organizer row. The [current launcher](https://sim.tasc.run/core/) has six rows, including a slot shared by Timer, Calculator, Ledger and Contacts. The physical key legends and the boot wordmark stay fixed.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="terminal/settings-dark.png">
  <img src="terminal/settings-light.png" alt="Settings at all four sizes. Arrows flank each value, and the selected row uses the opposite palette.">
</picture>

The panel and active output are separate in **Device & display**. See the [light](terminal/device-light.png) and [dark](terminal/device-dark.png) readouts. Current Core frames have two tones. Dark mode swaps the palette. Hardware lab can simulate partial updates. Grayscale rendering, ghosting and refresh latency still need hardware work.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="terminal/power-dark.png">
  <img src="terminal/power-light.png" alt="At five percent battery, the inspector shows GNSS blocked, Power shows automatic saving and Sleep displays the wake action.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="terminal/timer-dark.png">
  <img src="terminal/timer-light.png" alt="The same 25-minute countdown at 12, 14, 15 and 17 pixels, with auto-save off.">
</picture>

Timer uses the same native renderer as Notes. Compare the [light](terminal/timer-light.png) and [dark](terminal/timer-dark.png) captures. The Rust and Go guests produced identical initial frames on the reference and experimental cores at each text size.

[Cartridges](https://sim.tasc.run/) shares the text size. Its launcher, Clock, Timer, Notes and Settings use the same TrueType face and proportions with HTML controls. Rasterization can vary by browser.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="terminal/dark.png">
  <img src="terminal/light.png" alt="The same 240 by 320 Notes screen at 12, 14, 15 and 17 pixels, fitting 11, 9, 8 and 7 lines respectively.">
</picture>

The [light sample](terminal/light.png) shows a saved note. The [dark sample](terminal/dark.png) shows a draft with Save enabled. Both use the [Core renderer](https://github.com/tasc-run/core/tree/f2b4d7fc444aaa9421673e737f8bc0765d3f83dc/firmware/fonts) at native resolution. Open the images at full size to inspect the strokes. The [master drawings and generation instructions](https://github.com/tasc-run/core/tree/main/firmware/fonts) live in Core. The [TrueType font](https://sim.tasc.run/TascTerminal-Regular.ttf) and the samples follow the [brand policy](https://github.com/tasc-run/.github/blob/main/BRAND.md).

## Subsystems

Use the nine [square SVGs](identity/) alongside their names. The same 9 × 9 grid and orange registration point connect the designs. Core uses a perimeter, Specs uses a document, Registry uses a set of packages, Link uses two diagonals, Gateway uses a compass, Workspace uses parallel stripes, Web uses a globe, Community uses a diamond and Tasc Find uses a relay mast with radio waves. Preserve the supplied backgrounds on both light and dark surfaces. The palette uses slate `#303638`, paper `#f7f6ef` and signal orange `#ff5626`. The main organization mark remains monochrome.

The website uses transparent versions of the subsystem symbols without the background dots. Their foreground follows the page color scheme, including manual overrides. The fixed backgrounds in the social PNGs keep the original light/dark pairings on sites that can display only one share image.
