<img align="right" width="76" height="76" alt="" src="design-system/identity/workspace.svg">

# Tasc / Workspace

Multi-repository environment, shared design system and GitHub maintenance tools for Tasc.

[Project page](https://workspace.tasc.run/) · [Documentation](docs/index.md) · [Roadmap](https://github.com/orgs/tasc-run/projects/1) · [Discussions](https://github.com/tasc-run/.github/discussions) · [Contributors](CONTRIBUTORS.md) · [Contributing](https://github.com/tasc-run/.github/blob/main/CONTRIBUTING.md)

## Project status

**Early development — establishing the foundations.**

Try the [Essential and Focus profile demo](https://sim.tasc.run/) or [run System Core in your browser](https://sim.tasc.run/core/). Both show a simulated T-Deck Pro keyboard. System Core runs the same Timer, Calculator, Ledger and Contacts WebAssembly packages as local QEMU. Press N on Home to open Notes. In System Core, open Timer and use **Hardware lab** to compare the Rust and Go packages or simulate a missing service. **Device & display** identifies the e-paper panel and its active rendering modes. The [firmware lab](https://lab.tasc.run/) covers local emulation.

Core compiles [system and app screens](design-system/README.md#declarative-app-views) from TSX. Calculator uses the [guest SDK’s TSX subset](https://ui.tasc.run/#sdk). The host handles focus, input and rendering. Compare [Calculator’s native and web controls](https://ui.tasc.run/), [run Calculator in System Core](https://sim.tasc.run/core/?app=calculator) or use the [app SDK](docs/index.md#calculator-and-the-app-sdk) to create a Rust or Go app. Once both compatible images are built, `pnpm firmware:widgets` runs the Calculator upgrade and private history tests on disposable flash with a read-only firmware mount. `pnpm firmware:sqlite` checks the [private databases](https://github.com/tasc-run/core/blob/main/docs/sqlite.md), versioned migrations, typed queries, isolation and memory use on both cores.

[Move a virtual cartridge](https://sim.tasc.run/core/#cartridge-lab) from Device A to B. Launch apps from it or open a portable note and agenda with local apps. Select **Calculator history** and **Contacts** independently for private SQLite databases on the cartridge. Run `pnpm firmware:portable`, `pnpm firmware:portable-db` and `pnpm firmware:portable-contacts` after building both QEMU images. See [the walkthrough](docs/index.md#virtual-cartridges).

Try [Calendar](https://sim.tasc.run/core/?app=calendar), [Clock](https://sim.tasc.run/core/?app=clock) and [Tasks](https://sim.tasc.run/core/?app=tasks) under **Home → Organizer**. The browser starts with all three installed. For local QEMU, [install the packages](docs/index.md#organizer), [set the virtual clock](https://docs.tasc.run/#date-time) and grant access. Run `pnpm firmware:calendar` on both frozen builds with disposable flash.

[Open Contacts](https://sim.tasc.run/core/?app=contacts) to create and search synthetic records. From this checkout run `pnpm firmware:contacts` on both existing QEMU builds. Set `TASC_DB_STRESS=1` to fill the directory and verify all 64 entries across an app update, restart and Core change. [Controls and storage layout](https://github.com/tasc-run/core/tree/main/examples/contacts).

[Try Ledger](https://sim.tasc.run/core/?app=ledger) to explore the paged storage API. Run `pnpm firmware:pages` for a 256-entry private SQLite file on both QEMU builds. Use `TASC_DB_STRESS=1 pnpm firmware:pages` for repeated edits and memory samples. Run `pnpm firmware:capacity` to verify 2,048 entries across 64 pages, a Rust-to-Go package update and recovery after flash rotation.

With Docker Compose and Core checked out alongside Workspace, run `pnpm dev` for the [interactive simulator](http://127.0.0.1:4177) or `pnpm firmware:screen` for [live ESP32-S3 firmware in QEMU](http://127.0.0.1:4178). Rust is the reference Core. Choose TinyGo in the monitor or start the experimental Core with `pnpm firmware:screen --core tinygo`. See the [local guide](docs/index.md#run-tasc-locally) and [bootstrap report](BOOTSTRAP_REPORT.md). Physical hardware support remains unverified. The [roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md#milestones) tracks hardware validation, richer layouts and planned connectivity.

Use `pnpm app:examples` to generate two local releases for [App Manager](docs/index.md#app-manager). Run `pnpm firmware:manager` to test installation, updates and removal on both cores without touching your saved device.

[Try Tasc Link · Nearby](https://sim.tasc.run/core/?app=finder) with two virtual phones. Approve a request in Settings, ring the simulated T-Deck and test a separation alert. Use `pnpm firmware:finder` for the [local QEMU checks](docs/index.md#nearby-device-recovery) with both frozen firmware images.

[Try Tasc Find](https://find.tasc.run/) without Tasc OS or run the [network simulation](https://docs.tasc.run/#find-relay) with two virtual repeaters and a gateway. Run `pnpm firmware:find` to check the virtual route and `pnpm firmware:relay` to test serial forwarding on both Cores. See the [international setup and regional hardware guides](https://find.tasc.run/guide/) before choosing a board. Radio transmission and solar power are pending hardware validation.

[Try Field lab](https://docs.tasc.run/#field-lab) to exchange messages and synthetic coordinates between two virtual devices. Run `pnpm firmware:field` for GPS and radio checks or `pnpm firmware:travel` for Pack and Units on frozen QEMU images. The [bench bridge](https://github.com/tasc-run/core/tree/main/tools/board/mesh/) supports an external GPS or the onboard receiver and requires a separate radio companion. The [USB, GPS and radio status checks](https://github.com/tasc-run/core/tree/main/firmware/drivers/gnss/) await hardware validation.

## Development

Use Node.js 22.23.4 or a newer even-numbered release. You also need Git and pnpm. Run the checkout helper without flags first to review destinations.

```sh
node tools/checkout.mjs
node tools/checkout.mjs --apply
pnpm --dir ../web install --frozen-lockfile
pnpm test
pnpm check
```

See the [development guide](docs/index.md) for examples and limitations.

## Across Tasc

[Core](https://github.com/tasc-run/core) · [Tasc Find](https://github.com/tasc-run/find) · [Specs](https://github.com/tasc-run/specs) · [Registry](https://github.com/tasc-run/registry) · [Link](https://github.com/tasc-run/link) · [Gateway](https://github.com/tasc-run/gateway) · [Web](https://github.com/tasc-run/web) · [Community](https://github.com/tasc-run/.github)

[Security reporting](https://github.com/tasc-run/.github/blob/main/SECURITY.md) · [Governance](https://github.com/tasc-run/.github/blob/main/GOVERNANCE.md) · [RFCs](https://github.com/tasc-run/specs/tree/main/rfcs)

## License

Original automation, configuration, tests and code examples are under
[Apache 2.0](LICENSE). The UI generator reads [Core source](https://github.com/tasc-run/core/tree/main/src)
under [MPL 2.0](LICENSES/MPL-2.0.txt). Core material carried into generated
outputs retains those terms. Asset generators do not grant rights to the
artwork they encode or produce, including [lettering outlines](design-system/outlines.json).

Original documentation and specifications are under [CC BY 4.0](LICENSES/CC-BY-4.0.txt).

The Tasc name, logos, illustrations and other visual assets are reserved under
the [brand policy](https://github.com/tasc-run/.github/blob/main/BRAND.md).
Third-party material, including fonts and dependencies, retains its own terms.
