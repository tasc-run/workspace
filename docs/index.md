# Local development

## Try it in a browser

[Try Calculator on the website](https://ui.tasc.run/) or [open it directly in the simulator](https://sim.tasc.run/core/?app=calculator). To build, install or update an app, see [Calculator and the app SDK](#calculator-and-the-app-sdk).

Open the [profile demo](https://sim.tasc.run/) for Essential and Focus or [run Core as WebAssembly](https://sim.tasc.run/core/). In System Core, save a note with Rust, switch to TinyGo on the same device, then restart and reopen Notes. Both builds share that device’s note of up to 512 UTF-8 bytes. To move a note between devices, use [virtual cartridges](#virtual-cartridges).

The browser runs the firmware’s system logic compiled to WebAssembly. Timer, Calculator, [Ledger](https://sim.tasc.run/core/?app=ledger) and [Contacts](https://sim.tasc.run/core/?app=contacts) use the same packages here and in local QEMU. The [Organizer apps](#organizer) start installed in the browser. The [firmware lab](https://lab.tasc.run/) explains how to run the ESP32-S3 image and App Manager locally. Start with the [documentation](https://docs.tasc.run/) or go directly to a project page.

[Core](https://core.tasc.run/) · [Specs](https://specs.tasc.run/) · [Registry](https://registry.tasc.run/) · [Link](https://link.tasc.run/) · [Gateway](https://gateway.tasc.run/) · [Workspace](https://workspace.tasc.run/) · [Web](https://web.tasc.run/) · [Community](https://community.tasc.run/)

## Requirements

Use Node.js 22.23.4 or a newer even-numbered release, pnpm and Git. Run these commands from the workspace
repository. Web uses Astro and has its own lockfile.

## Assemble the repositories

Keep the workspace in a dedicated parent directory alongside the other Tasc
repositories. Check the proposed locations before cloning.

```sh
node tools/checkout.mjs
node tools/checkout.mjs --apply
```

Only the second command contacts GitHub. It clones missing siblings from
`tasc-run` over HTTPS. Every existing path is skipped, including empty folders
and symlinks. No pulls, branch switches or resets occur. Verify the origin and
contents of any pre-existing checkout before running its code.

## Run Tasc locally

Start Docker Desktop on macOS, or Docker Engine with Compose on Linux. Use a recent Compose v2 or v5 with support for `--wait` and `start_interval`. Run these commands from Workspace. The simulator and firmware commands need only the sibling Core checkout. No USB device is needed.

| Command | Result |
| --- | --- |
| `pnpm dev` | Starts the [cartridge simulator](http://127.0.0.1:4177) and [WebAssembly Core](http://127.0.0.1:4177/core/). Essential and Focus share one note in cartridge mode. |
| `TASC_BOARD=tdeck-pro-v11 pnpm firmware:board --core rust` | Compile the experimental USB console, microSD, [GNSS and radio status drivers](https://github.com/tasc-run/core/tree/main/firmware/drivers/gnss/) without flashing. Choose `tdeck-pro-v10` or `tdeck-pro-v11` and either Core. Read the [hardware protocol](https://github.com/tasc-run/core/blob/main/docs/hardware/t-deck-pro.md) and [serial development guide](https://github.com/tasc-run/core/tree/main/tools/board) before using a board. |
| `pnpm firmware:travel` | Verify Pack and Units on both frozen images. Includes protected SQLite, clipboard, upgrades, capacity and frame comparisons. |
| `pnpm firmware:finder` | Exercise [nearby device recovery](#nearby-device-recovery) on both frozen QEMU images and compare native frames with WebAssembly. |
| `pnpm firmware:find` | Run the [eight-node simulation](#tasc-find-repeaters) on each frozen QEMU build. |
| `pnpm firmware:relay` | Build and test the standalone Tasc Node serial fixture with Rust and TinyGo in QEMU. |
| `pnpm firmware:field` | Run [Field lab](https://github.com/tasc-run/core/blob/main/docs/field-lab.md) with two disposable QEMU profiles, GGA/RMC replay, clock and position checks, simulated Meshtastic and MeshCore messages. No radio is opened. |
| `pnpm firmware:secure-screen` | Run the [protected monitor](http://127.0.0.1:4179/) on loopback. Keep the recovery codes outside the checkout. |
| `pnpm firmware:secure` | Test protected profiles, app data and encrypted media on both frozen images. Includes a three-device guest transfer. |
| `pnpm firmware:screen` | Starts the [QEMU monitor](http://127.0.0.1:4178) with Rust. Use `--core tinygo` to start the experimental build. Both can also be selected in the monitor. |
| `pnpm firmware:build` | Builds one ESP32-S3 firmware in `../core/firmware/build/<core>/`. Keep these binaries off physical devices. |
| `pnpm firmware:ui` | Compare the boot logo, Home, Status, About, Notes, Settings, Device, Power, Sleep and Timer in WebAssembly and local QEMU with the same input data on temporary flash. Check [Tasc Terminal](https://github.com/tasc-run/core/tree/main/firmware/fonts) at 12, 14, 15 and 17 px with both cores. |
| `pnpm firmware:test` | Runs both host suites, tests each firmware in QEMU and checks four successive boots on shared test flash, including navigation, notes, screen output and deletion. |
| `pnpm firmware:apps` | Run both bundled WebAssembly versions of Notes inside each ESP32-S3 firmware in QEMU, then check persistence on shared test flash. |
| `pnpm firmware:pages` | Load Ledger on disposable flash with both frozen SQL3 builds. Verify 256 entries after restart, guest and Core changes. Set `TASC_DB_STRESS=1` for 100 extra edits per app and Core pairing. |
| `pnpm firmware:portable-contacts` | Move a 64-slot Contacts database across four SQLite windows in both Core orders. Check edits, deletions, read-only media and unchanged local flash. |
| `pnpm firmware:portable-db` | Verify private Calculator SQLite history on a virtual cartridge with independent device flash, read-only checks and a browser edit. |
| `pnpm firmware:portable` | Verify [virtual cartridges](#virtual-cartridges) between independent devices with both frozen builds, a browser Wasm handoff and a SQLite attachment. |
| `pnpm firmware:calendar` | Exercise [Organizer](#organizer) on both frozen firmware builds with disposable flash. Compare the simulator with local QEMU and check that system records survive a restart. |
| `pnpm firmware:contacts` | Exercise [Contacts](https://sim.tasc.run/core/?app=contacts) on disposable flash with both frozen SQL3 builds. Check 17 records, search, editing, copy, update, restart, deletion and reuse. `TASC_DB_STRESS=1` fills 64 slots and checks overflow. |
| `pnpm firmware:capacity` | Fill 64 pages on each frozen build with `appblocks`. Check 2,048 entries, a Rust-to-Go update, 32 edits, rotation, restart and removal on disposable flash. |
| `pnpm firmware:sqlite` | Inspect Calculator’s private SQLite rows after update and reboot. Test isolation, removal and migration and measure heap on both existing QEMU builds. Use `TASC_DB_STRESS=1 pnpm firmware:sqlite` to add 100 saves per guest and Core. |
| `pnpm firmware:widgets` | Test Calculator on both existing QEMU builds with read-only images. Run `pnpm firmware:test` once first to prepare compatible images. |
| `pnpm firmware:manager` | Exercise installation, updates, removal, recovery and Core changes on temporary QEMU devices. |
| `pnpm app:examples` | Create Rust and Go releases of the same Notes app in `../core/firmware/build/examples/`. |
| `pnpm app:bundle` | Build and check the two approved `.tasc` packages in `../core/firmware/build/packages/`. |
| `pnpm app:pack MANIFEST MODULE OUTPUT` | Package one JSON manifest and Wasm module at a new path. |
| `pnpm app:inspect FILE` | Print package metadata, requested permissions and digest without executing the app. |
| `pnpm firmware:emulate` | Opens a separate QEMU console. Type `write Hello`, `reboot`, then `notes` on separate lines. Quit with Ctrl+A followed by X. |
| `pnpm firmware:debug` | Starts QEMU with the Xtensa debugger and stops in `app_main`. Use `continue` or `quit`. |
| `pnpm dev:stop` | Stops and removes this Compose project's services. Browser storage and the host build directory remain. |

### Check the simulated device

Both browser modes identify the **LILYGO T-Deck Pro**. Open **Device & display** to see available and unavailable features. Core also shows the model in **Home → About**. The [driver](https://github.com/tasc-run/core/tree/main/firmware/drivers) describes the board. Only initialized services allowed by policy are enabled. The current target is e-paper with virtual touch, keyboard and one-bit black and white output. The panel supports four gray levels and partial refresh. Both paths are inactive. Color is unsupported. In **Hardware lab**, try synthetic battery, GNSS, Wi-Fi, display latency and storage states. Cartridges also offers a virtual slot and a clock. No physical sensors or radios are accessed.

In the local QEMU console, enter `features` for the whole report or `feature gnss` for one service. Open App Manager and inspect a [Notes package](https://github.com/tasc-run/core/tree/main/firmware/apps). Both Rust and TinyGo reject missing requirements and allow optional features to be absent. A storage feature check and a write grant are separate decisions.

### Organizer

The simulator includes [Calendar](https://sim.tasc.run/core/?app=calendar), [Clock](https://sim.tasc.run/core/?app=clock) and [Tasks](https://sim.tasc.run/core/?app=tasks). Open **Home → Organizer**. Expand **Organizer packages**, remove and reinstall an app, then check that the records are still there. Use synthetic data. Browser storage and local QEMU flash are separate and unencrypted.

1. For QEMU, run `pnpm firmware:test` once for a compatible pair of images. Start the [local monitor](http://127.0.0.1:4178/) with `TASC_FROZEN=1 pnpm firmware:screen`.
2. Choose **App Manager → Organizer** and install each package. You can also use **Choose .tasc file** with [Calendar](http://127.0.0.1:4178/examples/calendar.tasc), [Clock](http://127.0.0.1:4178/examples/clock.tasc) or [Tasks](http://127.0.0.1:4178/examples/tasks.tasc) downloaded from the running monitor.
3. Set **Settings → Date & time** to manual or GPS mode. For GPS mode choose a sample position in **Hardware lab**. Open an app from Organizer and review the fingerprint. Choose **Allow** to save and receive reminders. **Read** leaves the category read-only.
4. Save an appointment, create an alarm and add a task. Choose **Organizer → Notifications** to review due reminders and history. Switch Core and verify the saved items. Try quiet mode, wake and app permissions under **Settings → Preferences**.

Use `pnpm firmware:calendar` for the automated run. The [Organizer guide](https://github.com/tasc-run/core/blob/main/docs/calendar.md) explains recurrence and the shared limit of 32 records. The [storage guide](https://github.com/tasc-run/core/blob/main/docs/organizer-storage.md) covers the one-time import of a valid legacy agenda and recovery.

### Virtual cartridges

[Protected profiles](https://sim.tasc.run/core/?secure=1#cartridge-lab) support independent devices A–Z and guest access with just the cartridge code. For local QEMU, first run `pnpm firmware:test`, then `pnpm firmware:secure-screen`. Use the [recovery and transfer guide](https://github.com/tasc-run/core/blob/main/docs/secure-storage.md). These profiles use `.qemu/secure/` and leave existing plaintext devices untouched.

Open [System Core](https://sim.tasc.run/core/#cartridge-lab) or the [local monitor](http://127.0.0.1:4178/). In **Virtual cartridge**, choose Device A, insert and save a sample note or task. Eject, select Device B and insert the same cartridge. Approve access, edit, then eject and return to A. Use **Export** and **Import** to move a `.tascart` file between the two environments. Data is unencrypted.

To [move an address book](https://github.com/tasc-run/core/blob/main/docs/virtual-cartridges.md#take-contacts-to-another-device), install Contacts on A and B through App Manager, select **Contacts database** before insertion and choose **Open Contacts → Enable saving**. In the [browser lab](https://sim.tasc.run/core/#cartridge-lab) select **Contacts**. Eject before switching devices. Use invented records and keep a backup. The first Contacts database upgrades the export to `TASCART/3`, unreadable by older builds. Calculator can travel independently in the same file.

To [move Calculator history](https://github.com/tasc-run/core/blob/main/docs/virtual-cartridges.md#take-calculator-history-to-another-device), install Calculator on both QEMU devices, select **Calculator history** before insertion and choose **Open Calculator → Enable saving**. The browser has both releases and saves automatically. Run `pnpm firmware:portable-db` against the frozen images to verify both directions.

In QEMU, first run `pnpm firmware:test` and then `TASC_FROZEN=1 pnpm firmware:screen`. Use `pnpm firmware:portable` for the automated trace on disposable flash. Device A uses `.qemu/screen.bin`, B uses `.qemu/screen-b.bin` and the monitor stores the image in `.qemu/portable.tascart`. Eject before switching devices or Core in the monitor. To use an installed release, clear **Use cartridge apps** and keep **Portable agenda** selected. The [guide](https://github.com/tasc-run/core/blob/main/docs/virtual-cartridges.md) covers local installs, read-only access, attachments and backups.

### Calculator and the app SDK

Open the [Tasc UI catalog](https://ui.tasc.run/) and compare the web controls with the 240 × 320 native display. Run the same [Calculator in System Core](https://sim.tasc.run/core/?app=calculator). Choose Rust or TinyGo as the system, then choose the package independently. Timer, Calculator, Ledger and Contacts share one Home slot. By default Calculator keeps ten completed operations in local browser storage. The UI catalog and simulator use separate origins. Select [Calculator history on a virtual cartridge](#virtual-cartridges) to take a separate history between devices.

To try the simulated T-Deck keyboard, open Calculator and turn off touch and the timer service in **Hardware lab**. Press each key separately. Alt and Sym apply to the next key only.

| Action | Simulated key sequence |
| --- | --- |
| Calculate 6 × 7 | Alt, F, Alt, A, Alt, Z, Sym, E |
| Browse older or newer entries | H or J |
| Use the selected result | R |
| Copy or paste a number | Y or V |
| Back or Home | Alt, Backspace or Alt, Enter |

The result should be 42. Return Home and press Enter to reopen the selected app. Set **Storage** to **Full** to check that Core blocks launching the app. Restore **Ready**, reopen Calculator and press H to verify that the result survived. Physical key mapping still needs a board test.

In the local monitor, choose **App Manager → Calculator · Rust v5**. Confirm the installation, close the manager, then select **Enable saving**. Enter `6 * 7 =`. Copy the result and try **Paste device**. Update to **Go v6** and use **Older** to find 42. Saving new entries needs another grant. Switch Core, open App Manager and launch Calculator to check the retained record. The device clipboard clears on reboot. Removing Calculator deletes its [private SQLite database](https://github.com/tasc-run/core/blob/main/docs/sqlite.md). The first write grant after a revision 2 or 4 upgrade imports existing history and adds a completion counter in a second table. Typed queries read current rows without writing to flash. Notes stays independent.

Core compiles [system screens and built-in app views](../design-system/README.md#declarative-app-views) into the native renderer. The [SDK](https://github.com/tasc-run/core/tree/main/sdk) compiles a limited [TSX view](https://github.com/tasc-run/core/blob/main/examples/calculator/ui.tsx) into the guest. Use Node.js and the Rust or TinyGo toolchain documented there. Run these commands from Workspace. Stop the live preview with Ctrl+C before installation.

```sh
pnpm tasc create counter --language rust
pnpm tasc build counter
pnpm tasc dev counter
pnpm tasc install counter/build/counter.tasc
```

With a compatible firmware pair, `TASC_FROZEN=1 pnpm firmware:screen` reuses both images. `pnpm firmware:widgets` tests the packaged Calculator releases on temporary flash without changing your monitor’s storage.

### Timer packages

Open **Home → Timer** in [System Core](https://sim.tasc.run/core/) and turn on auto-save. Select a preset, start and pause the countdown. Switch the guest language under **Hardware lab → Timer package**. Changing the Core is independent. The browser loads the same pinned packages as the firmware monitor and saves progress separately from Notes.

In local QEMU open **App Manager → Timer · Rust v1**, inspect and confirm Install. Enable auto-save, use the app and then update to **Timer · Go v2**. Progress survives with write access reset. Removing Timer erases the app’s private state. Use `pnpm firmware:manager` to repeat these checks on disposable flash. See the [event SDK experiment](https://github.com/tasc-run/core/tree/main/experiments/timer-wasm).

### Device and power

Open **Settings → Device** in System Core or local QEMU. Use the five pages to distinguish ready, blocked, uninitialized and unsupported hardware. **Settings → Power** stores manual saver and sensor preferences across Core switches. QEMU reports unknown battery status and simulates sleep. In the browser Hardware lab, choose **Fix**, then **5%**. Automatic saving blocks GNSS until the charge recovers or charging starts. Enable **Partial preview** to inspect display updates or try virtual input with touch disabled.

### Nearby device recovery

Open [Find my device](https://sim.tasc.run/core/?app=finder) or choose **Settings → Find my device** in local QEMU. Choose **Pair**, then **Request** under **Tasc Link · Nearby**. Approve Phone 1 on the device. Scan, ring and stop. Try a scan with Phone 2 and expect a refusal. Move Phone 1 away and wait 30 seconds before trying **Safety check** on Phone 2. See [the full exercise](https://github.com/tasc-run/core/blob/main/docs/nearby.md).

Build both images once with `pnpm firmware:test`. Run `pnpm firmware:finder` to check two disposable devices. For manual checks, run `TASC_FROZEN=1 pnpm firmware:screen` and use the panel or the [Link CLI](https://github.com/tasc-run/link/blob/main/docs/index.md#find-a-simulated-device). The CLI is restricted to the ordinary local monitor on port 4178. Use the panel for an unlocked protected device.

The pairing exists only in memory. Guest and mounted-cartridge sessions cannot enroll a device. These tests use no Bluetooth, real locations or commercial finding networks. Physical pairing, audible output and power use still need hardware work.

### Tasc Find repeaters

[Try the browser route](https://docs.tasc.run/#find-relay). After approving the phone, choose **Enable LoRa** on the simulated device. Send a test signal with both repeaters off. Enable R1, retry, enable R2 and retry again. Check delivery with a device fix, compare a witness report and try a gateway outage.

After `pnpm firmware:test`, run `pnpm firmware:find`. Five virtual devices, two repeaters and one gateway each have their own QEMU profile. The host supplies sample locations, topology, time, encrypted packets and the temporary queue. The test verifies both frozen images remain unchanged.

Run `pnpm firmware:relay` to build the separate [Tasc Node serial bench](https://github.com/tasc-run/core/tree/main/firmware/relay#uart-exercise). Each console starts off. Use `enable R1` on the first instance and `enable R2` on the second. Use `disable` to stop forwarding. These are QEMU tests only. Never flash the emulator images onto a radio board.

[Experimental protocol](https://github.com/tasc-run/specs/blob/main/docs/find-network.md) · [International guide](https://docs.tasc.run/find/guide/) · [Europe](https://docs.tasc.run/find/europe/) · [Americas](https://docs.tasc.run/find/americas/) · [Asia and Oceania](https://docs.tasc.run/find/asia-pacific/) · [Italiano](https://docs.tasc.run/find/it/)

The [standalone relay demo](https://tasc.run/find/#relay) uses the TypeScript implementation and JSON samples in [Specs](https://github.com/tasc-run/specs/tree/main/find). Edit the repeater guides in Specs under `docs/find-relay*`. Run `pnpm public:sync` to refresh the Markdown in Web and `pnpm check` to detect drift before publishing both repositories.

### Shared controls

Try the [interactive Notes preview](https://docs.tasc.run/#note-preview) in Astro. To check native screens in the simulator, run `node --test ../core/simulator/wasm/screens.test.ts` from Workspace. For changes to the eleven controls, see the [design system](../design-system/#shared-controls). Run `pnpm ui:sync` to regenerate the firmware header and Web assets, then `pnpm public:sync` after rebuilding Core artifacts. Run `pnpm check` before publishing.

### Display settings

Open **Home → Settings** on the [Core simulator](https://sim.tasc.run/core/) or the [local monitor](http://127.0.0.1:4178/). Tap a Home row to open it and use Back to restore the previous selection. The title, status line, rows and controls follow the body size. See the [screen comparisons](../design-system/README.md#tasc-terminal).

Tap the arrows on **Text size** (12, 14, 15 or 17 px) or **Theme** (System, Light or Dark). Use Alt+E or Alt+X and Enter from the keyboard. System follows host appearance. The two browser modes share the text size within one origin. Firmware saves both settings in NVS on the virtual device and restores them across restarts and Core switches. A failed readback shows **Not saved**. On UART use `ui 14` to redraw the current page with a 14 px body for this boot.

### Select a Core

The firmware commands accept `--core rust` or `--core tinygo`. You can also set `TASC_CORE`. A command-line option takes precedence. Rust is the default and reference implementation. TinyGo is experimental. Running `firmware:test` without a selection runs the complete compatibility suite. With a selection, the host still checks both implementations and QEMU runs the selected suite only.

```sh
pnpm firmware:screen --core tinygo
pnpm firmware:emulate --core rust
pnpm firmware:test
```

In the monitor, open Notes and save some text. Under **Notes / WebAssembly**, switch between Rust and Go without restarting. Both implementations read the same note. In the terminal, use `app` to see the running module and its counters, then `app go` or `app rust` to switch. Both trusted modules ship with the firmware. See the [guest sources and rebuild instructions](https://github.com/tasc-run/core/tree/main/experiments/notes-wasm).

Select the other Core. QEMU starts a fresh process, verifies its firmware identity and returns to Home. Open Notes again to check the saved text. A normal firmware restart keeps the selected Core. Boot prefers `notes-rust`, then another runnable app in slot order. Switching does not change the default for a future Compose launch. The first compilation for each Core can take several minutes.

### App Manager

The [firmware monitor](http://127.0.0.1:4178/) installs local packages over the emulated serial port. After the initial firmware build, changing an app requires no rebuild or reboot.

```sh
pnpm app:examples
pnpm app:inspect ../core/firmware/build/examples/field-notes-v1.tasc
pnpm firmware:screen
```

1. Select **App Manager → Choose .tasc file**. Open `field-notes-v1.tasc` in `../core/firmware/build/examples/`. Review the ID, size, requested access and digest. Only approve files from a trusted source. **Install** starts the Rust guest with read-only access.
2. Close the manager, grant **Read & write** and save a note. Open the manager and choose `field-notes-v2.tasc`. **Update** starts the Go guest under the same ID. The note stays and writing requires a new grant.
3. Switch Core, reopen the manager and select **Launch** for `field-notes`. Check the revision and saved text. **Remove** frees the slot and keeps the shared note. If you remove all apps, install a trusted package to reopen the note.

Eight slots are available, including both factory apps. To restore a removed factory app, run `pnpm app:bundle` and install the corresponding file from `../core/firmware/build/packages/`. A replacement must have a higher revision than the installed release. Reinstalling after removal starts a new revision history.

Use `pnpm firmware:manager` for the same lifecycle on disposable flash, including interrupted transfers and cross-Core recovery. The full `pnpm firmware:test` includes this suite. For serial commands see `../core/firmware/README.md`.

### Packages and permissions

From Workspace, inspect the two approved build inputs without starting Docker.

```sh
pnpm app:bundle
pnpm app:inspect ../core/firmware/build/packages/rust.tasc
pnpm app:inspect ../core/firmware/build/packages/go.tasc
```

In the monitor, set the Rust app to **Read only**. Switch to Go, edit the shared note and return to Rust. The new text is visible and editing remains disabled for Rust. Select **Read & write** and confirm to restore editing. The device remembers each app's setting across restarts and Core changes. The terminal has independent storage and provides `access read` and `access write`.

The format draft in `../specs/rfcs/0002-app-package.md` covers a single module and its requested permissions. The monitor accepts trusted local apps using `tasc.notes.v0` or `tasc.events.v1`. The first interface can read the entire shared note. The second supports the Timer countdown, the [Organizer service window](https://github.com/tasc-run/specs/blob/main/decisions/0009-organizer.md) and the [compiled TUI1 grid](https://github.com/tasc-run/specs/blob/main/decisions/0006-event-apps.md#button-grid-view). Event apps can keep a 32-bit state. Grid apps can request a private 512-byte window. [Paged SQLite](https://github.com/tasc-run/core/blob/main/docs/sqlite.md#paged-access-with-ledger) lets Contacts and Ledger work with larger data sets one window at a time. Organizer apps use category grants and system records instead. Only explicit copy and paste operations move up to 31 printable ASCII characters through the volatile device clipboard. The digest checks integrity. There is no publisher authentication or isolation guarantee for untrusted apps.

The [TypeScript profile demo](https://sim.tasc.run/) shares one note between Essential and Focus. [System Core](https://sim.tasc.run/core/) keeps its own note per simulated device. The [firmware](https://github.com/tasc-run/core/tree/main/firmware) runs on the ESP32-S3 emulator. Its Home menu offers Status, About, Notes, Settings, the active event app and Organizer. Install Timer or Calculator through the monitor on fresh flash. By default the monitor uses `build/screen/<core>/`, so it can stay open during a CLI run. A frozen monitor reads `build/<core>/` instead. Keep both images unchanged while it is running. Run terminal firmware commands one at a time because they share build directories.

Monitor devices A and B and the terminal each have independent storage. Each stores display settings, installed apps, grants, private event state, shared Organizer records and one 512-byte UTF-8 note. The monitor uses `.qemu/screen.bin` and `.qemu/screen-b.bin`. The terminal uses `.qemu/terminal.bin`. These files live outside the build directory and are ignored by Git. They are unencrypted. Stop the corresponding process before copying a backup. Before adding the 128 KiB `organizer` partition, the launcher checks for erased space and saves a private `.pre-organizer` copy of a device with `appblocks`. Older layouts use `.pre-appblocks`, `.pre-appdb` or `.pre-apps` according to the original layout. The first successful change to each legacy database moves it to the new format. An unknown layout or existing backup during migration stops startup. `pnpm dev:stop` preserves these files. Test and debugger sessions use disposable storage.

The first firmware command builds a Docker image with ESP-IDF, chip tools, Espressif QEMU and a pinned wasm3 interpreter. Allow several minutes and free disk space for the toolchain and Docker build cache. After that, compiling and running the firmware require no external services. If startup fails, inspect `docker compose logs emulator`. After editing simulator sources, reload the server with `docker compose restart simulator` and refresh the browser.

Only loopback ports are published. To run the optional Astro dev server with the Web checkout, use `pnpm dev:web` and open [port 4321](http://127.0.0.1:4321/). The first start fetches dependencies into a temporary filesystem. Two additional commands exercise existing fixtures, `docker compose run --rm registry` to print the local catalog and `docker compose run --rm gateway` to print an offline sync proposal. Both exit after printing JSON. [Link](https://link.tasc.run/) and [Gateway](https://gateway.tasc.run/) use sample files. Device pairing and live synchronization are [planned](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md#milestones).

### Hardware boundary

Use [the host USB tools](../tools/device/README.md) outside Docker. `pnpm device:detect` only lists local port names. Record the [untouched device baseline](https://github.com/tasc-run/core/blob/main/docs/hardware/t-deck-pro.md) before opening a port. Physical flash and restore are disabled until a matching release and recovery path are reviewed. QEMU builds target virtual flash with no T-Deck Pro peripheral drivers.

## Refresh the public simulator and catalog

After changing Core or Registry, run `pnpm public:sync` in Workspace to regenerate the static copies under Web’s `public/sim` and `public/registry`. The command runs locally and leaves unexpected files for review. Review the diff in Web, run `pnpm check` in Workspace and `pnpm test` in Web, then include the generated files in the Web commit. Web deploys from its own main branch after tests. Its release check compares the served pages, assets, WASM modules and catalog with the build.

## Check the local state

```sh
pnpm --dir ../web install --frozen-lockfile
pnpm test
pnpm check
```

- **test** checks the GitHub configuration, PNG dimensions, preview uniqueness
  and checkout plan. Community templates and relative document links are checked
  when the sibling `.github` checkout is present.
- **check** verifies generated firmware and Web controls against Core, builds the
  static Astro pages and runs the Node test suites in Core, Specs, Registry, Link, Gateway
  and Web. It runs Core against the specification vectors and each catalog
  manifest, checks the generated catalog and compares the complete offline
  Link → Gateway → Link preview against fixtures in both repositories.

Use `pnpm ui:sync` to compile the [system screens](https://github.com/tasc-run/core/blob/main/src/ui/screens.tsx)
and Cartridges display, and regenerate control metrics, Web CSS, terminal sizes and SVG arrow paths from Core’s
[controls](https://github.com/tasc-run/core/tree/main/src/ui) and theme palette.
After a native change, [rebuild the renderer](https://github.com/tasc-run/core/blob/main/firmware/main/ui.md#verification)
before running `pnpm public:sync` and `pnpm check`.
This also copies the [design system](../design-system/) wordmark and symbol into Core’s
simulator. Review both repositories after regeneration. Each remains buildable on its own.

Both checks run locally. Neither checks deployment, tests on hardware or
changes GitHub settings. See [GitHub administration](../tools/github/README.md)
for the separate organization commands.
