# Tasc M0 bootstrap report

**December 23–26, 2026 · Europe/Rome**

**Status — M0 remains open.** The website and contact address are live. All eight main branches are protected and licensing is published. A push to Web’s `main` branch passed the tests and published to Cloudflare automatically. The private webmail interface still needs a signed-in check. Physical board validation remains open in Core #1.

[Try Calculator](https://ui.tasc.run/) · [Open System Core](https://sim.tasc.run/core/?app=calculator) · [SDK and verification](#calculator-and-the-app-sdk-24-december-2026) · [SQLite capacity](#sqlite-capacity-and-flash-writes-25-december-2026) · [Contacts](#contacts-25-december-2026) · [Organizer](#organizer-and-installable-apps-25-december-2026) · [Virtual cartridges](#virtual-cartridges-25-december-2026) · [Portable SQLite history](#portable-sqlite-history-25-december-2026) · [Portable Contacts](#portable-contacts-25-december-2026) · [Secure Storage](#secure-storage-and-microsd-25-december-2026)

## Public release, 24 December 2026

The dated experiment entries below record what was known at each step. This release adds public verification for the firmware experiments, simulator and site.

- Published the pending work on the eight protected main branches. Confirmed the branch rules again on all eight. Repository homepage fields now point to [Core](https://core.tasc.run/), [Specs](https://specs.tasc.run/), [Registry](https://registry.tasc.run/), [Link](https://link.tasc.run/), [Gateway](https://gateway.tasc.run/), [Workspace](https://workspace.tasc.run/), [Web](https://web.tasc.run/) and [Community](https://community.tasc.run/) respectively. Checked existing metadata before editing and read back every description and homepage.
- Published the [organization README](https://github.com/tasc-run) and revised architecture diagram. Signed-out WebKit loaded the current README, three images and ordered pins at 390 and 1440 pixels in light and dark modes without horizontal overflow. Updated the [written roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md) and the [GitHub project](https://github.com/orgs/tasc-run/projects/1) description and README. The project still links three issues. Core #1 is open and its project status is Blocked pending hardware.
- Added eleven public custom domains to the existing static site, with a host-scoped [URL rewrite](https://github.com/tasc-run/web/blob/main/infra/rewrite.json). The original documentation URL remains available with a canonical link to [docs](https://docs.tasc.run/). No changes to mail routing, private inbox or billing. The [Web release](https://github.com/tasc-run/web/actions/runs/51569689771) ran the tests and compared 25 production responses with its build, including the two WASM modules, the public catalog and the keyboard module. A second comparison passed using fresh IPv4 lookups because the development machine still cached negative answers for docs and sim.
- [Cartridges](https://sim.tasc.run/) and [WebAssembly Core](https://sim.tasc.run/core/) have separate local storage. Core runs the Rust and TinyGo system logic, with the browser supplying storage and input. WebKit exercised the 35-key layout, typed and tapped text, accents, selections and persistence on both public pages at 320, 393 and 1440 pixels. Rust and TinyGo shared a 512-byte note across restarts. A 513-byte edit could not be saved. No physical keyboard driver has been validated.
- The [firmware run](https://github.com/tasc-run/core/actions/runs/51567544268) passed the shared QEMU tests, including Rust install → TinyGo update → Rust removal → TinyGo cold boot on one flash image. The subsequent [keyboard change](https://github.com/tasc-run/core/commit/8f6d971a7ce1cd0412f8721cf47b78db5860beba) affects the browser simulator only. The [lab](https://lab.tasc.run/) documents local QEMU. No public emulator service or paid infrastructure was provisioned.
- Added `pnpm public:sync` to refresh Web’s static copies of the simulator and catalog. `pnpm check` checks for stale or unexpected assets. The release passed strict TypeScript checks, 85 Node tests across repositories, the Astro build, guest checks, 12 manifest vectors and the Link/Gateway fixture comparison. Regenerating the profile graphics reproduced the published diagram.

### Device interaction follow-up

- Moved Back and Home into the virtual screen and removed the separate row of simulator buttons. The [interaction study](https://github.com/tasc-run/specs/blob/main/docs/interaction.md) describes the key combinations, touch controls and the test still needed on the reference device. The [milestones](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md#milestones) distinguish today's two browser layouts from planned microSD cartridges, contextual dashboards and offline use.
- Chrome and WebKit exercised both public modes at 320, 393 and 1440 pixels. Tests covered touch, keyboard-only navigation, ordinary editing, cancellation of an unsaved exit and reopening a saved note. The local resolver subsequently returned both docs and sim normally over HTTPS. The [Web deployment](https://github.com/tasc-run/web/actions/runs/51570825509) verified 25 public responses. The [Core workflow](https://github.com/tasc-run/core/actions/runs/51570815389) passed both QEMU suites and cross-boot checks. The local total reached 86 Node tests.
- All 33 distinct links and images in the public profile resolved after the Workspace guide was published. The GitHub verification command found zero metadata differences. No live hardware, e-paper timing or touch controller results are claimed.

## Public identity

- [tasc-run](https://github.com/tasc-run) was an empty GitHub Free organization. Updated its display name to Tasc, location to Italy, website to https://tasc.run and description to “Open-source, modular, offline-first personal computing platform.” Checked the saved values through REST and in the public header. The founder’s personal profile was left untouched.
- Used the organization’s **Verified and approved domains** flow. The Free plan exposed the control. Added the single GitHub-generated TXT at `_gh-tasc-run-o.tasc.run` through Cloudflare CLI after checking existing records. Confirmed propagation, completed GitHub verification and checked the badge and API flag. This verification step changed only the requested TXT. Later website and mail changes are listed below. No billing settings changed.
- The public email was initially withheld. After an inbound delivery and confirmed reply, set hello@tasc.run on the organization. A signed-out visitor sees the address in the GitHub header. No funding system exists, so there is no funding file.
- Uploaded the framed lowercase t and dot to the organization through Safari. The [master and exports](design-system/) use Helvetica Neue Bold outlines, optical spacing, paper and slate. A 16 px preview complements the 128, 256 and 512 px PNGs. GitHub serves a resized version. The [verification code](tools/github/public.mjs) compared the GitHub version and master at 96 px with a 2% RMS tolerance and passed.
- Uploaded all eight [1280 × 640 social previews](design-system/previews/) through each repository’s Settings → General → Social preview. GitHub reported a custom image on each repository. The public CDN images matched every rendered RGB pixel of the eight slate and paper designs.
- The [public profile README](https://github.com/tasc-run/.github/blob/main/profile/README.md) contains the manifesto, repository map, prospective architecture, evidence by stage and contribution links. The architecture is a proposal. All eight repositories have dedicated descriptions, topics, README files, documentation, development checks and [pixel identities](design-system/identity/).
- GitHub originally sorted pins alphabetically. Reordered them in the public view and verified via GraphQL and anonymous browser sessions in this order — Core, Specs, Registry, Link, Gateway, Workspace. The organization onboarding suggestions were hidden to access the controls.

## Community

[Community](https://github.com/tasc-run/.github) hosts the contribution guide, conduct rules, founder-led governance, independent review requirements, support, security and PR template. Both the requested top-level issue templates and GitHub’s inherited `.github/ISSUE_TEMPLATE` copies are present and checked for agreement. All eight repositories have the 16 requested labels and private vulnerability reporting enabled. Preserved GitHub’s existing accessibility label. No issue was marked good first issue.

Enabled [Discussions](https://github.com/orgs/tasc-run/discussions) in .github and linked it as the organization source. Published the [welcome announcement](https://github.com/orgs/tasc-run/discussions/1). Added RFCs, Hardware, Applications and UI and design. Renamed Q&A to Developer support while preserving its answer format. Retained Announcements, General, Ideas, Show and tell and the existing Polls category.

Created [Tasc — Roadmap](https://github.com/orgs/tasc-run/projects/1) in the organization and made it public. The current CLI session lacks Projects scope, so changes were made in the authenticated browser. The saved table displays the built-in Milestone and Status, plus Subsystem, Priority, Hardware target and Complexity. The status order is Backlog, Ready, In progress, In review, Blocked and Done. The public table shows three real issues in Backlog with their subsystems. Priority, complexity, milestones and estimates were not assigned without triage.

| Work | Evidence |
| --- | --- |
| First reference board run | [Core #1](https://github.com/tasc-run/core/issues/1) |
| Missing applications in a cartridge | [Specs #1](https://github.com/tasc-run/specs/issues/1) |
| Stale synchronization responses | [Link #1](https://github.com/tasc-run/link/issues/1) |

An immediate replay of the issue bootstrap used an incomplete list response and opened duplicate #2 issues in these three repositories. They were closed as not planned with a reference to each original. Only #1 is linked in each case. The [issue checker](tools/github/roadmap.mjs) now checks the recorded canonical numbers and stops on mismatches. Rechecked in dry-run and apply modes with no further creation.

## Local and public evidence

- [Workspace commands](tools/github/README.md) are additive and use explicit write flags. Existing differing values require review. The automation stores no access tokens. The eight public main branches were populated through Git, with the founder’s GitHub noreply address for the bootstrap commits.
- `pnpm github:doctor` reported zero drift. Repeating `pnpm github:bootstrap --apply` and `pnpm github:sync --apply` produced zero writes and zero drift. `pnpm github:assets` reproduced the tracked artwork without changes. After the Web and Core updates, `pnpm github:verify` compared the organization, repositories, private reporting, labels, topics, published README files, documentation, profile artwork, pins, avatar, Discussions and preview images. All checks passed. The project table and profile layout were checked separately in a browser.
- `pnpm test` passed 16 Workspace tests. `pnpm check` passed 37 sibling tests across Core (12), Specs (2), Registry (2), Link (3), Gateway (3) and Web (15). The 12 specification vectors passed. Registry → Core printed `field-notes: notes, clock`. Link → Gateway → Link matched the fixtures. These were local runs.
- Signed-out GitHub checks covered Light and Dark at 390 and 1440 px. The initial table scrolled horizontally on phones. Replaced it with a list, then verified the three embedded SVGs loaded and the article had no overflowing children. All 21 original profile links returned HTTP 200, including two rechecked after rate limiting. The updated profile links to the live website and its documentation. A fresh signed-out inspection confirmed the email, website, documentation and license section. The public project returned HTTP 200 and showed the expected six fields and three issues.

## Web and device design

- [Web](https://github.com/tasc-run/web/commit/e117d8be8fd42a787e659d0cabd59eb4e8ad5ecc) now uses Astro 7.5.3 with static output. A frozen pnpm install and build produced `dist/index.html` and `dist/docs/index.html`. Both pages use one layout and a native theme selector. The only browser script initializes the preference before CSS. Astro diagnostics run separately with the check CLI reported no errors, warnings or hints.
- [Core](https://github.com/tasc-run/core/commit/58203c0308b87d55477648af773c370a0dd6c9e8) provides System, Light and Dark host previews for the same cartridge. The host supplies the system appearance. The fallback is Light. Foreground contrast is 11.33 to 1. The [control sheets](https://github.com/tasc-run/core/blob/main/docs/index.md#shared-controls) illustrate the status label, selector, action and list rows. [Workspace](tools/ui.mjs) generates the Web CSS variables from Core’s themes and control metrics. `pnpm ui:sync` regenerates them. `pnpm check` detects drift. Device rendering, input and the compiled UI remain planned.
- Before further CSS adjustments the Astro migration gave zero changed pixels in the four home screenshots at 390 and 1440 px. Then adjusted the manifesto’s contrast, the mobile label and the documentation code blocks. The technical drawing has a transparent background without a dot grid. The illustration, wordmark and eight subsystem images follow the selected appearance.
- On the first local preview, tested navigation and manual theme overrides against the opposite OS setting at 320, 390, 768, 861, 1024 and 1440 px. Both pages kept the preference without horizontal page overflow. The selector measured 112 × 44 px with a 14 px chevron inset, the primary action 212 × 44 px and the status marker 10 × 10 px. Checked keyboard focus, System mode and image loading. At 390 px with scripts disabled both routes followed the OS and hid the inactive picker.
- On iOS the external link glyph could render as a blue emoji and standalone SVGs could use the wrong palette. Web and Core now share [arrow paths](https://github.com/tasc-run/core/blob/main/src/ui/arrows.json). Astro embeds the wordmark, device drawing and eight subsystem motifs using the page’s current colors. A WebKit run against production verified the drawing, link icons and wordmark in 16 combinations of home and docs, 393 and 1440 px, system color and opposite manual preference. This test used mobile emulation.

## Deployment and mail

- Published [tasc.run](https://tasc.run) and the [guide](https://tasc.run/docs/) on Cloudflare Workers Static Assets. A frozen pnpm installation, tests and a dry run preceded the first release. The latest verified manual release is [Web 4242d69](https://github.com/tasc-run/web/commit/4242d696899a53534d7254c3d2d88793563e8cbe). The custom domain uses HTTPS. A proxied www CNAME and one redirect rule retain the path and query. Both pages returned 200 and `www.tasc.run/docs/?m0=true` returned 301 to the corresponding apex URL.
- Installed the Cloudflare Workers and Pages GitHub App with only [Web](https://github.com/tasc-run/web) selected. It has no branch protection exception. After the Cloudflare sign-in, the dashboard offered `tasc-run/web` and `main`. The Workers Builds default token would grant access across the account. Left that integration inactive and chose [GitHub Actions](https://github.com/tasc-run/web/blob/main/.github/workflows/production.yml) for production. The GitHub App remains installed and is not required by the workflow.
- Created the GitHub `production` environment with a single allowed branch, `main`. The Cloudflare CLI rejected the requested token provisioning. Created the dedicated account token in the Worker’s external CI/CD settings instead. Read back the policy through the API and verified a single Individual Workers Editor grant for `tasc-web` without zone permissions. Only the deploy step receives the environment secret. No credentials were committed.
- The [first run](https://github.com/tasc-run/web/actions/runs/51477974107) passed the tests and uploaded the site. Its final custom domain operation failed because the token had no zone access. The site stayed available. Separated version upload and activation from domain management without expanding permissions.
- The [next push](https://github.com/tasc-run/web/commit/80b151c5ee393b281ad1f260d309764a9c5deba6) triggered a [successful production run](https://github.com/tasc-run/web/actions/runs/51478352018). A frozen install and all 15 Web tests passed before upload. The workflow checked the commit and run tag, activated the matching version, then compared the home and guide HTML byte for byte with the tested build. Cloudflare reported that version serving 100% of traffic. Repeated the 16 WebKit checks against the live pages. GitHub verification reported zero drift and the eight protected branches passed again.
- Configured a dedicated EmailFlare instance with its own Worker, database, storage, cache and access policy. A single receiving rule routes hello@tasc.run. There is no catch-all. The native sending binding is restricted to that sender. Cloudflare Access protects the inbox and blocks public setup. No other project was reconfigured. The existing account already provided Workers Paid and R2. No upgrade or purchase was made.
- The zone previously had no mail routing. Enabled Email Routing and Email Sending for tasc.run, with the required MX, SPF, DKIM, DMARC and bounce records. An initial routing call supplied the apex in a subdomain field and was rejected. Using the zone-level command succeeded. Both services reported ready.
- A real test reached the dedicated inbox, with SPF, DKIM and DMARC passing. The reply used Cloudflare Email Sending directly and arrived in the original Gmail conversation. This verifies end-to-end mail transport. The webmail Reply button still needs an authenticated interface check. Anonymous requests for the inbox, setup and account endpoint redirect to Access. The private deployment notes and 16 passing mail application tests remain outside the public repositories.

## Licensing and branch protection

- GitHub identifies [Core](https://github.com/tasc-run/core#license) as MPL-2.0 and the other six software repositories as Apache-2.0. Community prose uses CC BY 4.0 as its primary license and Apache 2.0 for original code. The licenses of copied Core material remain in effect. Documentation and specifications use CC BY 4.0. CC0 applies only to [the identified original Registry metadata](https://github.com/tasc-run/registry#license). [Brand assets](https://github.com/tasc-run/.github/blob/main/BRAND.md) are reserved and third-party material retains its existing terms. License texts were verified against [SPDX](https://github.com/spdx/license-list-data/tree/8ef412df51e71cd92dafdf837676973375627222/text).
- Applied classic GitHub branch protection to `main` in all eight repositories. The only named user is `frnwtr`. No team or app is on the push list. Administrator enforcement is enabled. Force pushes and branch deletion are disabled. The authorized account can still push directly. A read-only `pnpm github:main` verified eight protected branches with zero pending, and authorized pushes succeeded afterward. No destructive push was attempted.
- Local screenshots are outside the repositories in `output/playwright/`. See `public-{390,1440}-{light,dark}.png`, `roadmap-live.png`, `live-{393,1440}-{light,dark}.png`, `wordmark-verified.png`, `arrows-verified.png` and `core-both.png`. The Core controls are host previews.

## First local boot experiment

- [Core 0cd4fee](https://github.com/tasc-run/core/commit/0cd4fee79c884d5085e45197f0439d402b90f625) adds two separate environments. The JavaScript simulator runs Notes, Clock and Timer. The experimental C firmware boots under ESP-IDF 6.1.1 in Espressif QEMU and displays Home, Status, About and a splash screen. It has no application runtime, physical display driver or board release.
- [Workspace 43b28e3](https://github.com/tasc-run/workspace/commit/43b28e381ec9db6d97abdb52fdb549146f199047) connects the [Compose services](docs/index.md#run-tasc-locally) and [host USB tools](tools/device/README.md). Local checks on Apple Silicon passed 20 Workspace tests, 42 tests across six sibling repositories and 12 manifest vectors. The optional Astro container served the home page. Registry and Gateway ran their offline examples. Stopping and restarting the local environment restored both loopback endpoints.
- Three local firmware builds, including one run as the checkout owner, produced identical application binaries. The UART identifier `b9cb79ca` matched the local ELF digest prefix. Checked the boot marker, heap report, NVS initialization, menu selection, 240 × 320 monochrome frames and restart. GDB reached `app_main`. QEMU logged `rtcinit: o_code calibration fail` before the shell reached `System ready.`. ESP-IDF’s default debugger script attempted an unsupported OpenOCD reset. [Workspace 08545ca](https://github.com/tasc-run/workspace/commit/08545ca15815f7ea1240a242fb9d3da6b8c744db) connects directly to paused QEMU. The repeated debugger run reached the breakpoint without that warning. These runs provide no measurements for physical timekeeping, power, display refresh or board memory.
- WebKit at 393 and 1440 px retained the note after changing cartridges and reloading. Tested the timer, theme preference and keyboard navigation. The separate QEMU monitor responded to keyboard and button commands, returned the expected frame length and completed a software reboot. Local screenshots are in `output/tasc-local-simulator.zip`.
- USB detection found no candidate. Backup, flash and recovery checks used fixtures only. No physical port was opened. The emulator image has no approval for hardware writes. [Core #1](https://github.com/tasc-run/core/issues/1) remains open.
- The [first CI run](https://github.com/tasc-run/core/actions/runs/51541770696) could not write the runner-owned build directory. Running the container with the checkout owner's UID and GID fixed the issue. [Core 625b502](https://github.com/tasc-run/core/actions/runs/51542773882) passed host tests, compiled the firmware, exercised QEMU through reboot and saved its emulator artifacts. A fresh verification also found zero GitHub configuration drift and eight protected main branches.
- Compared the downloaded Linux x86-64 build with the local Linux ARM64 container build. The SDK configurations and all loaded ELF sections matched. Three debug sections differed, including compiler library paths. The CI ELF identifier was `f0fbe7f5`. The two `tasc.bin` files differed in 65 bytes covering the embedded ELF digest, checksum and trailing digest. The complete files are not byte-identical across architectures. Each firmware reported the identifier of its own ELF.

## Notes and language trials, 24 December 2026

Local verification on the `experiment/notes-qemu` branches. No deployment, GitHub configuration changes or physical board operations were performed for this experiment.

- Firmware now commits one multiline UTF-8 note to NVS and verifies it by reading it back. The monitor and terminal use different private flash files. Tests use temporary images. The build output contains only the pristine merged flash. Local device files remain unencrypted.
- `pnpm firmware:test` verified the ELF digest, heap, serial controls, screen pixels, invalid input handling and persistence. The original bytes and 240 × 320 monochrome frame matched after software restart and a new QEMU process. A 512-byte edit survived restart and deletion persisted through the third process. Separate host tests rejected failed writes and incompatible or truncated flash.
- The native comparison changed two functions, UTF-8 validation and hex decoding. C, Rust and TinyGo all passed the UART tests. Application images were 171,440, 172,336 and 172,160 bytes respectively. Each reported 382,292 heap bytes free at first boot and 382,128 with a saved note. See the sibling Core checkout at `experiments/README.md` for toolchains and limits.
- The original `pnpm firmware:apps` exercised Rust and Go guests on Node.js with QEMU as the storage device. Across three emulator processes, Rust wrote 37 bytes, Go read them and wrote 40, then Rust read all 40 and cleared the note. Verified the same exchange through the HTTP monitor in separate Docker containers. The later firmware experiment below supersedes this host setup.
- The simulator, monitor UI, site theme, product modules and their tests now use TypeScript. Node.js runs the CLI utilities and the QEMU monitor. ESP-IDF still uses its official Python tools. Strict TypeScript checks, Astro build, 64 Node tests and all 12 manifest vectors passed locally. The simulator still reads and writes `tasc.simulator.v1`.
- WebKit at 393 and 1440 pixels verified editing, restart, exact framebuffer equality, size checks and clearing in the monitor. The simulator retained a note across a cartridge switch and reload. The monitor rejected invalid origins, oversized requests and stale edits. Local screenshots are outside Git at `output/playwright/notes-restored-{393,1440}.png`.

## Selectable Core implementations, 24 December 2026

Local implementation on `experiment/notes-qemu` in Core, Specs and Workspace. The earlier codec experiment has been superseded. Rust is the reference and default. TinyGo is experimental. The two implementations now handle the complete current shell state, command dispatch, navigation, validation, edits and commit verification. Both link against the same C drivers. See Specs decision `0002-selectable-core.md`.

| Linux ARM64 Docker build | Application bytes | ELF prefix | First boot free heap | With note |
| --- | ---: | --- | ---: | ---: |
| Rust | 173,312 | `015abdef` | 381,796 | 381,632 |
| TinyGo | 172,848 | `960e3e3d` | 381,796 | 381,632 |

- Both host implementations passed the same C harness with simulated storage failures and readback mismatches. The first TinyGo build needed a runtime allocation for state initialization. Resetting the caller-owned state in place fixed the Xtensa link. An import check now rejects unexpected native dependencies.
- `pnpm firmware:test` ran with network disabled inside Docker. Both images passed independent UART, input, framebuffer, reset and cold-boot checks. On one isolated flash, Rust wrote 47 bytes, TinyGo verified them and wrote 512, Rust confirmed and cleared them, and TinyGo confirmed deletion. The UART navigation trace and deterministic frames matched across four QEMU processes.
- Verified the Rust and TinyGo console and monitor entry points. WebKit at 1440 and 393 pixels checked both directions, canceled a switch with unsaved edits and verified the restored screen. Screenshots are in `output/playwright/dual-{rust,tinygo}-{1440,393}.png`. The monitor rejected an invalid Core, a cross-origin request and a stale choice. Stopping only the isolated test QEMU process also stopped its monitor.
- Both `firmware:apps --core rust` and `firmware:apps --core tinygo` passed with the earlier Node.js host. These checks covered firmware storage across guest languages.
- Static checks, Rust tests, Go tests, both shared driver runs, 65 Node tests, the site build and all 12 manifest vectors passed locally. The CI job now builds both images and runs the shared suite. Remote CI and Linux AMD64 remain unverified. The Xtensa linker reported missing GNU stack notes in toolchain objects. QEMU continued to report the known RTC calibration warning and reached the ready state.
- No physical firmware installation, changes to GitHub settings or production deployment were performed.

## WebAssembly inside the firmware, 24 December 2026

Local work on `experiment/notes-qemu` in Core, Specs and Workspace. Specs decision 0003 describes the experiment. Both firmware images now embed the Rust and Go Notes apps and a pinned wasm3 interpreter. The monitor independently selects the Core and the app. A restart returns to the Rust app on the current Core. The QEMU runner only drives UART and checks the images and responses. A separate TypeScript host tests the modules outside QEMU.

| Linux ARM64 Docker build | Application bytes | ELF prefix | First boot free heap | With a note, Rust app |
| --- | ---: | --- | ---: | ---: |
| Rust | 287,360 | `6e0ee513` | 268,640 | 268,480 |
| TinyGo | 286,528 | `660251d4` | 268,640 | 268,480 |

- Rebuilt both guests from source in a temporary directory. They matched the embedded modules byte for byte, Rust 1,259 bytes and Go 1,596 bytes. A clean firmware build passed. An incremental build rejected a modified copy of the Go module. A prior 6 KiB generated stack configuration successfully migrated to 32 KiB.
- `pnpm firmware:apps` and `pnpm firmware:test` passed locally. The full suite confirmed 13 boots per Core including resets. Each guest rejected malformed UTF-8, a control byte and an oversized length directly in the interpreter. All four combinations passed UTF-8 edits, unchanged writes, the 512-byte limit, app switches, matching pixels and restart. New QEMU processes confirmed persistence and deletion. The alternating Core test used one disposable NVS image.
- On each Core the free heap was 268,480 bytes before and after ten app switches. Peak memory use remains unmeasured. Docker host tests with the same interpreter and fake storage covered failed guest replacement, read and commit errors. The monitor and terminal flash files were excluded from tests.
- WebKit at 1440 pixels in light mode and 393 pixels in dark mode confirmed all four combinations, draft protection, matching pixels and deletion. The monitor rejected an unknown app, a foreign origin and stale switch and restart requests. Screenshots are outside Git at `output/playwright/wasm-{rust,tinygo}-{1440,393}.png`. The normal monitor was restored on port 4178 with Rust.
- Strict TypeScript checks, 65 Node tests, the Astro build, guest digest checks and 12 manifest vectors passed. Local builds still reported the Xtensa toolchain GNU stack warnings and QEMU RTC calibration warning. Remote CI, Linux AMD64 and physical hardware remain unverified. Only the two bundled trusted apps are supported. No public installer or untrusted code isolation is claimed.

## App packages and permissions, 24 December 2026

Local implementation on `experiment/notes-qemu` in Core, Specs and Workspace. Draft RFC 0002 describes the `.tasc` layout and access rules. The two bundled releases initially retain read and write access to one shared note. The owner can restrict either package to reading and explicitly restore editing from the monitor or local UART. NVS stores the settings separately, bound to the approved digest. The guest cannot grant itself access.

| Linux ARM64 Docker build | Application bytes | ELF prefix | First boot free heap |
| --- | ---: | --- | ---: |
| Rust | 300,480 | `94ce85de` | 268,212 |
| TinyGo | 299,664 | `358b5955` | 268,212 |

- `pnpm app:bundle` produced `rust.tasc` (1,339 bytes) and `go.tasc` (1,676 bytes). Repeated generation, standalone packing and inspection passed. The two images embed identical package bytes. Firmware checks the header, module and digest against the reviewed package identity before starting the interpreter.
- `pnpm firmware:apps` and `pnpm firmware:test` passed. The full run confirmed 26 boots. Shared loader tests rejected malformed packages and simulated failed grants. All four Core and guest pairs denied editing and deletion in read-only mode in QEMU. The Rust → TinyGo switch preserved the Go app's restriction. Free heap was 268,020 bytes before and after ten app switches on each Core with saved permissions.
- In a separate Rust QEMU build, a Go package requesting read access only could not receive a write grant. Changing its revision in the generated file without changing the approved digest caused activation to fail. The Rust app, note contents and display remained unchanged. Test builds and flash images were temporary.
- WebKit at 1440 pixels in light mode and 393 pixels in dark mode verified read-only controls, cancellation of access changes with unsaved edits, re-enabling editing, Core changes and deletion. Direct HTTP attempts to save and clear returned 403 with unchanged guest counters. A stale grant returned 412. Screenshots are in `output/playwright/pkg-{rust,tinygo}-{1440,393}.png` outside Git. The regular monitor resumed on port 4178 with Rust.
- Strict TypeScript checks, 71 Node tests, the Astro build and 12 manifest vectors passed locally. The Xtensa toolchain GNU stack warnings and QEMU RTC calibration warning remain. CI configuration includes package tests and artifact paths. Remote CI and physical hardware remain unverified. No external installation, signing, public distribution or sandbox for third-party code is provided.

## App Manager, 24 December 2026

Local implementation on `experiment/notes-qemu` across Core, Specs and Workspace. The [walkthrough](docs/index.md#app-manager) covers the monitor and two reproducible releases. Decision 0004 and draft RFC 0002 in Specs describe the lifecycle. Both cores share the firmware manager, ESP-IDF storage and wasm3 adapter. The browser confirms a file and transfers it over UART. The emulated ESP32-S3 verifies and runs it.

| Core | Firmware bytes | ELF prefix | First boot free heap | QEMU boots including resets |
| --- | ---: | --- | ---: | ---: |
| Rust | 305,088 | `287ec471` | 267,424 | 20 |
| TinyGo | 304,288 | `9df4fb26` | 267,424 | 20 |

- `pnpm app:examples` generated `field-notes-v1.tasc` (1,339 bytes, Rust) and `field-notes-v2.tasc` (1,676 bytes, Go). Installation and update start read-only. The firmware rejects write access when the manifest only asks to read. Removing every app leaves the manager available. Reinstallation recovered the saved note.
- The dedicated `pnpm firmware:manager` run passed. The final `pnpm firmware:test` run included the extended manager suite, both host implementations, native storage failure tests and 40 verified boots. Both ELF files and the respective firmware partitions matched their starting bytes during app changes. Free heap was 267,232 bytes before and after ten bundled guest switches per Core.
- Both cores rejected duplicates, missing targets, repeated and lower revisions, changed or malformed packages, incompatible guest signatures and incomplete uploads. Shutting down QEMU after transfer but before commit preserved the prior release, grant and note. Both cores installed and updated a 64 KiB module, filled eight slots, rejected overflow and reused a freed slot. A shared image passed Rust install → TinyGo update → Rust removal → TinyGo restart.
- Initial QEMU checks exposed stale bytes in a long-lived flash mapping and repeated app reports when switching on the Status page. Direct partition reads and validation of the final report fixed these failures. Both cases passed in the full rerun.
- WebKit exercised install, grant, edit, update, reboot, launch and removal on a disposable device at 1440 pixels in light mode and 393 pixels in dark mode. A 375-pixel run also checked Status, removal of every app, restart, cancelled approval, reinstall and a Core switch. Screenshots are under `output/playwright/manager-*.png` outside Git. Eleven rejected HTTP requests left the revision, app list and guest counters unchanged.
- The regular monitor resumed on Rust at [port 4178](http://127.0.0.1:4178/). The previous virtual device had the recognized 4 MiB layout and an erased tail. Migration saved `.qemu/screen.bin.pre-apps` with mode 0600. The NVS region matched the recovery copy byte for byte. The independent terminal device was left untouched.
- Strict TypeScript, 74 Node tests, the Astro build, guest digest checks and 12 manifest vectors passed locally. The QEMU RTC calibration warning remains. No remote CI or hardware verification was performed. Packages are trusted local Notes modules. Publisher signatures, a third-party sandbox and secure deletion remain outside the experiment.

## Native Notes and Tasc Terminal, 24 December 2026

- [Core](https://github.com/tasc-run/core/commit/f2b4d7fc444aaa9421673e737f8bc0765d3f83dc) shares a single 240 × 320 monochrome renderer between the ESP32-S3 firmware and a freestanding WebAssembly module. The [browser simulator](https://sim.tasc.run/core/) runs Rust or TinyGo and keeps its own note. The cartridge demo uses separate storage. QEMU and App Manager stay local.
- [Tasc Terminal](design-system/README.md#tasc-terminal) covers 162 characters. The 12, 14, 15 and 17 px layouts fit 11, 9, 8 and 7 lines. The title, icons, line spacing, status strip, button text and button height follow the reading size. The provisional default is 15 px. The scale control separately changes the device preview and supports ruler calibration.
- Local `pnpm firmware:ui` compared 19 complete 9,600-byte frames per Core on disposable flash. All matched. `pnpm firmware:test` also passed on both cores, including 512-byte persistence through reboot and cold start, permissions, App Manager recovery and cross-Core changes. The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51580798364) runs the common checks independently.
- The [production deployment](https://github.com/tasc-run/web/actions/runs/51580848087) passed. The release verifier matched 31 public responses to the local build, including the font and WebAssembly modules. The Explore menu on [tasc.run](https://tasc.run/) links to all eight project sites, both browser modes and the local lab guide. [Interaction guidance and roadmap](https://github.com/tasc-run/specs/commit/2a5609a2ca9089b6670ef553cc0a501148f2b4c0) and the [organization profile](https://github.com/tasc-run/.github/commit/a068597aaf91306bda1b1481fec9b25f676e68dc) describe the current scope.
- Compared the deployed Core simulator against the local QEMU monitor using WebKit at 393 px in dark mode and Chrome at 1440 px in light mode. All 96 canvas comparisons matched, including size changes, selection, saving, clearing and restart. Both browsers loaded the public TrueType file with the same advance for i, 0, M, à, 1 and l. At 320, 393 and 1280 px all 24 combinations of viewport, size and Core passed touch tests for saving, cancelling deletion, clearing and navigation.
- No physical board was used. Reading comfort, accessibility for readers with dyslexia, refresh latency, ghosting and physical controls still require user and hardware testing. This is the first native Notes view. The complete compiled UI framework remains planned.

## System-wide type scale, 24 December 2026

- [Core](https://github.com/tasc-run/core/commit/c441f6a0b12d18a978c23fe3d7c8c49a0b237dd0) extended the native renderer to Home, Status and About. **System text** applies the four Tasc Terminal sizes across the device. The [screen samples](design-system/README.md#tasc-terminal) show the same layout in both themes. The wordmark and physical keyboard legends stay fixed.
- The [Core simulator](https://sim.tasc.run/core/) and [Cartridges](https://sim.tasc.run/) share the preference on the same origin. At this stage the local QEMU monitor kept a separate choice. The firmware now owns that preference as described below. The UART command `ui 14` redraws the current page without changing selection or writing the note. Cartridges uses the TrueType font with HTML controls. Its pixels can vary by browser.
- Local `pnpm firmware:ui` matched 61 complete one-bit frames per Core, including Home selection, opening each row, returning and editing. The WebAssembly renderer used the current firmware values when comparing Status and About. The actual browser reports its own runtime and storage. The full firmware suite initially lost the UART acknowledgement during a 64 KiB package update. Rerunning the unmodified suite passed on both cores, including the largest package and cross-boot checks. The [Core workflow](https://github.com/tasc-run/core/actions/runs/51584511527) runs the same suite independently.
- During a delayed WebAssembly download the text selector could lose a change. [The fix](https://github.com/tasc-run/core/commit/5486d9dbafba12ea6235118c3e8630056d94b4a9) binds the preference before the download. WebKit and Chrome both restored 17 px, accepted a change to 12 px while waiting and started at 12 px. The [final deployment](https://github.com/tasc-run/web/actions/runs/51584518885) passed, including all 32 public page and asset comparisons.
- The deployed simulator and an isolated local monitor matched in 88 Home, navigation, Notes and restart comparisons across both cores in WebKit at 393 px and Chrome at 1280 px. Refreshing a monitor reconnects to running firmware, while reloading the simulator boots a fresh Core. The comparison checks the same selection in both. A separate Notes regression run matched 96 canvas comparisons through edits, saves, selections, clears and reboots. All 100 workspace and repository tests passed. The cartridge browser checks covered Home, Notes, Clock, Timer, Cartridges and Settings at 12, 14, 15 and 17 px on 320, 393 and 1280 px viewports.
- [Interaction guidance](https://github.com/tasc-run/specs/commit/bee0de3a5e9557ba4d580a548d67e95ac5eafa96) and the [organization profile](https://github.com/tasc-run/.github/commit/341d62d396f138a64cd6dc5cb6845bf1f5003e6d) reflect the shared system screens. Physical e-paper measurements and reader testing remain open.

## Display settings on Home, 24 December 2026

- [Rust and TinyGo](https://github.com/tasc-run/core/commit/0d1f7175988f57f430fc4d3058d56a6876b31ab3) both open Settings from the fourth Home row. Text size offers 12, 14, 15 and 17 px. Theme offers System, Light and Dark. The initial values are 15 px and System. Back and Home restore focus to Settings. See the [interaction guide](https://github.com/tasc-run/specs/commit/e73956d51d3cd520dff4a022dd5227a0e1c7a40a) and [native screen samples](design-system/README.md#tasc-terminal).
- The firmware now owns these choices. It stores a versioned three-byte record in `display/prefs` on NVS separately from Notes. The QEMU monitor reads the device report instead of applying an old browser preference. System follows the host palette in both previews. The browser Core uses local storage independently of QEMU. A failed write or readback shows **Not saved**.
- Local `pnpm firmware:ui` matched all 89 complete 9,600-byte frames per Core. The test supplied firmware readings for Status and About and accounted for the inverted Dark frame. On disposable flash, Rust saved 12 px and Dark. TinyGo restored them and saved 14 px and Light. Rust then restored the updated choices and the same note. `pnpm firmware:test` also passed on both cores, including app installation, update, removal, access and recovery. The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51587849005) runs separately.
- Strict TypeScript checks, all 102 Node tests across Workspace and its repositories, 12 manifest vectors and the Astro build passed. The [Web deployment](https://github.com/tasc-run/web/actions/runs/51588028599) passed, and an independent check matched all 32 public responses against the tested build. The [organization profile](https://github.com/tasc-run/.github/commit/312c07b862dc3325f7c00ee230fe7817f7627a8a) links to the updated simulator.
- The [deployed Core simulator](https://sim.tasc.run/core/) and an isolated local monitor matched in 66 canvas comparisons across both cores in WebKit at 393 px and Chrome at 1280 px. These covered touch, keyboard, Notes, restarts and Core switches. Both browsers followed host changes only in System mode. With storage blocked, both reported the failure and restored defaults on reload. Separate touch checks at 320 and 1366 px covered all four Home entries at each size under Calibrate, 1:1 and Fit.
- The regular simulator and Rust monitor resumed on localhost ports 4177 and 4178. The disposable device was removed. QEMU remains local. The physical display, touch and keyboard still need the [first-board test](https://github.com/tasc-run/core/issues/1).

- [Both simulator modes](https://github.com/tasc-run/core/commit/0b244dfe2f333d64161e5f83eec98cbd996f8e05) now expose theme and text size only through Home → Settings. The outer Display panel still calibrates the entire preview. All 103 Node tests and strict TypeScript checks passed. The [deployment](https://github.com/tasc-run/web/actions/runs/51590708805) passed all 32 public comparisons. WebKit at 393 px and Chrome at 1280 px verified the deployed controls, existing preferences, reload, Core switches, saved Notes and blocked storage on both simulator pages. This change left the firmware and Wasm binaries untouched.

## Device profile and app compatibility, 24 December 2026

- The [driver](https://github.com/tasc-run/core/tree/ddd65e0cfcde777373759918c836c1fde34d50b6/firmware/drivers) identifies the LILYGO T-Deck Pro in both simulator modes, on the Core About screen and in the local QEMU monitor. **Device & display** lists available and unavailable services. See the [light](design-system/terminal/system-light.png) and [dark](design-system/terminal/system-dark.png) captures.
- [Rust and TinyGo](https://github.com/tasc-run/core/commit/bd02d399d5891bab49039fd463e082fed366bc55) intersect board support, runtime readiness and policy. The [package draft](https://github.com/tasc-run/specs/blob/ba0eca76f77adc39c7303e71aab330b873e9e34f/rfcs/0002-app-package.md) adds required and optional feature masks and a guest query. Version 0 remains readable. A saved write grant tied to an earlier bundled package digest falls back to read-only until the owner allows editing again.
- Local `pnpm firmware:test` passed on both cores, including 89 matching 9,600-byte frames per Core, guest queries, v0 installation and a rejected update that preserved the previous app and note. The [GitHub firmware run](https://github.com/tasc-run/core/actions/runs/51599676392) also passed the full two-core QEMU suite and saved the emulator builds without writable flash. In Chrome, App Manager on disposable flash accepted optional GNSS and blocked a replacement that required GNSS on both cores. The regular services resumed on loopback ports 4177 and 4178. The disposable device was removed.
- Strict TypeScript checks, 114 Node tests across Workspace and its repositories, 12 manifest vectors and the Astro build passed. An initial live browser visit received an older Wasm module during rollout. The [snapshot exporter](https://github.com/tasc-run/workspace/commit/9e29d95cd1b990a94c976a5ee704afc9471015f8) now versions each Wasm URL by content. The [final Web deployment](https://github.com/tasc-run/web/actions/runs/51600411932) and an independent comparison of 34 public resources passed.
- [The live simulator](https://sim.tasc.run/core/) loaded the expected three module versions in Chrome at 1280 px and WebKit at 320 and 393 px. Verified both cores, model, feature lists, navigation, Settings, Notes and cartridge tools. Both browser engines also passed storage read denial, write denial, failure after startup and recovery checks. Local screenshots are in `output/playwright/driver-verified-*` and `driver-monitor-*`.
- The QEMU monitor remains local. The current renderer supports a 240 × 320 monochrome display. The board revision, physical inputs, GNSS, IMU, battery gauge and radios still need [hardware validation](https://github.com/tasc-run/core/issues/1). No sensor readings are simulated.

## Display profiles, Hardware lab and Timer, 24 December 2026

- [Core](https://github.com/tasc-run/core/commit/733f2987e1c15a2025a540d89caf8916532615be) describes the panel and active framebuffer separately. [LILYGO](https://wiki.lilygo.cc/products/t-deck-series/t-deck-pro/#product-parameters) identifies the GDEQ031T10 and CST328 touch controller. [Good Display](https://www.good-display.com/product/959.html) lists black and white, up to four gray levels and partial refresh. The virtual target exposes e-paper, touch and full frames at 240 × 320, one bit per pixel. Grayscale and partial updates are unavailable. Color is unsupported. Both cores rejected a color requirement and handled optional feature queries in QEMU.
- [Specs](https://github.com/tasc-run/specs/tree/f8fe21b81951b2862a780e30f4bd5af1d3ae65dc) records the display bits, [event interface](https://github.com/tasc-run/specs/blob/main/decisions/0006-event-apps.md), controls and roadmap. The experimental Rust and Go SDKs currently describe a countdown with one private 32-bit value. Notes still shares a document. Timer needs explicit write permission and restores paused. The browser allows only the pinned Timer releases. Keep untrusted code off the local monitor.
- [Hardware lab](https://docs.tasc.run/#hardware-lab) simulates low battery, charging, Wi-Fi, GNSS signal and policy, storage failures, timer availability and display delay. Ejection is virtual and limited to Cartridges. No physical input, power, sensor, refresh or removable media validation was performed. [Core #1](https://github.com/tasc-run/core/issues/1) remains open.
- Local `pnpm firmware:test` passed on Rust and TinyGo. Each matched 94 system frames of 9,600 bytes plus separate Timer comparisons at all four sizes. Both passed installation, time progression, consent, reboot, update, removal, private state and note preservation checks. The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51607027101) passed on the same implementation.
- On a disposable QEMU device, Chrome installed Timer Rust v1, enabled auto-save, paused at 14:59 and updated to Go v2. After switching to TinyGo the saved time was still 14:59 and write permission had reset. The disposable device was removed. Local simulator and Rust monitor resumed on ports 4177 and 4178. Both served the exact package bytes. QEMU remains local.
- The guest and browser builds reproduced their tracked bytes. Strict TypeScript checks, 130 Node tests across Workspace and its sibling repositories, 12 manifest vectors, the Astro build and the 29-file public snapshot check passed. The [Web release](https://github.com/tasc-run/web/actions/runs/51610289982) deployed from main after tests. All 39 public responses matched the build, including both versioned packages.
- Chrome and WebKit verified the [live simulator](https://sim.tasc.run/core/) and docs at desktop and mobile widths including 320 and 393 px. Checks covered both Core languages, guest switching, storage loss while editing, permissions, service loss, draft preservation, cartridge ejection and reinsertion, Settings and touch navigation. [Timer captures](design-system/README.md) match across both implementations at 12, 14, 15 and 17 px in each palette. View the device details in [light](design-system/terminal/device-light.png) and [dark](design-system/terminal/device-dark.png) mode.
- The [public profile](https://github.com/tasc-run) and architecture diagram now distinguish Timer from Notes. Verified the rendered README, three images and new documentation links in desktop Chrome and mobile WebKit. An initial read-only check flagged two unpublished Workspace guides. After their [publication](https://github.com/tasc-run/workspace/commit/1a79bfe0b7ab0b37f9e657576d09452ce39a58b7), `pnpm github:verify` reported zero drift and confirmed the avatar, pins, discussions, verified domain and public site checks.

## Shared UI, device inspection and power, 24 December 2026

- [Core](https://github.com/tasc-run/core/commit/fe123ff8e1a104b6c6c596b374c05dcd4cb35c9c) provides eleven [native controls](https://github.com/tasc-run/core/blob/main/firmware/main/ui.md). [Workspace](https://github.com/tasc-run/workspace/commit/e4fed0e58dc844d56d02243f9c7089387d9be902) generates the C header and Web stylesheet from the same metrics. The Astro selector and CSS use Core’s four type sizes and line spacing. See the [component map](https://github.com/tasc-run/core/tree/main/src/ui) and [design sheets](design-system/#shared-controls). The device draws a bitmap. The site uses semantic HTML. The TSX compiler and a general guest UI API remain planned.
- The [interactive preview](https://docs.tasc.run/#note-preview) uses Tasc Terminal and counts UTF-8 bytes against the Notes limit. Preview text stays on the page. The home page links to it. Chrome and WebKit verified the four size and line spacing pairs, contrast inversion, overflow, reset and the help dialog at 320, 393 and 1280 px. Separate checks covered the homepage wordmark, theme selector, SVG arrows and link to the documentation.
- [Specs](https://github.com/tasc-run/specs/commit/a96a638861d8c8bd3e442a07cc2ed744f5a93188) records controller bits 17 and 18, the device policy and updated roadmap. In [System Core](https://sim.tasc.run/core/), Settings → Device distinguishes unsupported, uninitialized, blocked and ready services. Power stores manual saver and sensor choices. A known battery reading of 10% or less while unplugged activates automatic saving. Sleep is simulated. The QEMU battery reading stays unknown.
- The browser and firmware use the panel adapter for two-tone output. Tests cover scaling, rotation, input mapping, pixel packing and refresh bounds. The browser lab simulates region updates. The firmware sends full frames over UART. An initial extra frame buffer prevented the largest app update from launching. Streaming one 30-byte row at a time restored the 65,536-byte replacement case on both cores with eight installed apps.
- Local `pnpm firmware:test` matched 192 complete 9,600-byte system frames per Core between the browser renderer and QEMU. The Rust → TinyGo → Rust test preserved Settings, Power and Notes on shared flash. On a separate temporary device, Chrome used touch and keyboard controls, simulated sleep, switched cores and verified saved preferences. Timer was installed, paused, updated from Rust to Go and reopened on TinyGo. The temporary device was removed. The local Docker simulator and QEMU monitor passed their health checks.
- The [Core workflow](https://github.com/tasc-run/core/actions/runs/51635911464) passed the ESP-IDF build, QEMU tests for both cores, permission checks and cross-boot verification. It archived both emulator builds without writable device storage. QEMU remains a local development tool.
- Strict TypeScript checks, 149 Node tests, 12 manifest vectors, the Astro build and the 33-file simulator and catalog check passed. The [Web workflow](https://github.com/tasc-run/web/actions/runs/51636444288) tested and [published the release](https://github.com/tasc-run/web/commit/885bc6f1b1e82c66f83c829faa36a6702122f55c) to Cloudflare. A separate comparison matched all 47 deployed responses against the local build.
- Live browser checks covered both Cores, guest selection, storage failure, the virtual controllers and service masks. With touch disabled, Chrome and WebKit used the simulated keyboard to inspect services, block and restore GNSS, sleep, wake and edit Notes. The preview performed a full redraw after five partial updates. Physical sleep current, panel response, grayscale, buttons, keyboard, touch and sensor readings still need [board validation](https://github.com/tasc-run/core/issues/1).
- The [organization profile](https://github.com/tasc-run/.github/commit/468e657d81eda66007e1b530afb0c438a7c46759) links to the preview. Chrome at 1440 px and WebKit at 393 px loaded all three profile images and confirmed the ordered pins. Read-only `pnpm github:verify` reported zero drift across eight repositories. Checks included the verified domain badge, avatar, eight social previews, discussions, 14 public pages and the canonical redirect.

## Calculator and the app SDK, 24 December 2026

- [Core 75ee1ba](https://github.com/tasc-run/core/commit/75ee1ba91c7f1b5c78c8c1df719b5773073cee96) adds a native grid renderer, a [TypeScript CLI](https://github.com/tasc-run/core/tree/main/sdk) and two [Calculator packages](https://github.com/tasc-run/core/tree/main/examples/calculator). One restricted TSX view defines the stack, two text bindings and keypad. Rust and Go implement the arithmetic in WebAssembly. Notes and Timer retain dedicated views. The full catalog includes eleven shared control definitions.
- The [event contract and roadmap](https://github.com/tasc-run/specs/commit/0f5b25e47ef8133be8912233c22bc4ce0e36a20e) distinguish the optional 512-byte private buffer from the 32-bit state and a volatile 31-character clipboard. Calculator keeps ten completed operations. On firmware, grant saving after each installation or update. The simulator and catalog store history separately by origin. There is no SQLite service.
- After the original grid test, the approved private-storage and clipboard extension required a new generic runtime build. We froze that final pair before installation. `pnpm firmware:widgets` mounted the existing images read-only, used disposable flash and matched 91 full 9,600-byte frames per Core. Rust v1 installed and Go v2 updated it without recompilation. Tests covered arithmetic, invalid layouts, Home, copy and paste, saved history across releases and reboot, clearing, relaunch and removal. The binary, ELF, base flash and emulated firmware partition stayed unchanged. The separate regression suite matched 192 system frames per Core and passed Notes, Timer and shared-flash tests.
- In the local monitor, `tasc install` installed Calculator, retained 6 × 7 through the Go update and the Core switch, then recalled 42 to compute 50. A second SDK counter used a three-button layout and produced 0 → 1 → 2 → 1 → 0 on both cores. These checks used temporary storage. The [independent CI run](https://github.com/tasc-run/core/actions/runs/51645061383) built its own pair and passed the same 91 Calculator and 192 system frame checks per Core. Its QEMU-only artifact excludes writable device storage. The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51794541207) passed both transfer directions on the published commit and reproduced the 58,416-byte heap sample on each Core. The [QEMU-only archive](https://github.com/tasc-run/core/actions/runs/51794541207/artifacts/17853181359) matched GitHub’s SHA-256 digest `e72ce63708dbdd0881d57522d278010f2cfa8d8b54ad8b4a966cff04a8c05b05`. All 21 entries passed ZIP validation. Both 4 MiB images contain the corresponding firmware at `0x10000` and erased settings and application storage. Calendar, Clock and Tasks matched the packages in the local sample byte for byte.

QEMU remains local for interactive use.
- [Web 763e1b7](https://github.com/tasc-run/web/commit/763e1b7f806859cc2d93c4051b976401c5a2825a) passed [production CI](https://github.com/tasc-run/web/actions/runs/51645394295). The new `ui.tasc.run` host uses the existing static Worker and the scoped root rewrite. We compared 57 live URLs against the release both with and without version queries. A first browser load during rollout hit a transient 404. Repeat checks passed in Chrome at 1280 px and WebKit at 393 and 320 px on both public surfaces. Tests covered all four guest/Core combinations in the simulator, decimal input, touch, focus, history, reload, private storage and clipboard fallback. Browser clipboard tests used an isolated adapter, leaving the computer clipboard untouched.
- Strict TypeScript checks, 174 Node tests across Workspace and its sibling projects, 12 manifest vectors, 36 generated public assets and the Astro build passed. The [organization profile](https://github.com/tasc-run/.github/commit/28370323765840cd9be199d7174c60aa6b6c8b1c) links to the catalog and SDK. Chrome and WebKit loaded all three profile images and the six pinned repositories in order. With touch and the Timer service disabled, the [simulated keyboard sequence](docs/index.md#calculator-and-the-app-sdk) produced 42 in WebKit. Back, Home, reopening, rejection with full storage and recall after recovery passed. Physical display, input, power and flash behavior remain unverified.

### Frozen images and package sizes

The local SHA-256 digests below identify the tested firmware binaries. CI builds can differ. These QEMU images are unsuitable for physical hardware.

| System Core | Local `tasc.bin` SHA-256 |
| --- | --- |
| Rust | `5da40f1f6c5d8ccb2ad502e6552ccbf721ed00cb9d8a229b0c617041e6520bf0` |
| TinyGo | `cf2c8311cbd2f0c7251a23f0f19996ad85ca6e3efdc26856c6d166eae2b89380` |

| Complete installable file | Rust bytes | Go bytes |
| --- | ---: | ---: |
| Timer | 653 | 1,361 |
| Notes | 1,347 | 1,684 |
| Calculator with history | 6,016 | 8,237 |

This sample averages 3,216 bytes per package (3.14 KiB). It excludes duplicate builds, starter projects, shared firmware, runtime memory and user data.

## Private SQLite databases, 24 December 2026

[Core 3364394](https://github.com/tasc-run/core/commit/336439482aaed656741fa38cb181428132cb20eb) and [Specs dd1ac71](https://github.com/tasc-run/specs/commit/dd1ac71c68e13f1502b84de42e76bea9d5cc4cd0) add one private database per app that declares [SQL1](https://github.com/tasc-run/specs/blob/main/decisions/0007-private-sqlite.md). The SDK generates Rust and Go bindings for one table of integer rows, up to 512 bytes in total. Firmware owns SQLite. The browser uses its own per-origin storage.

### Verification

- Froze both final builds of the shared runtime, then ran `pnpm firmware:sqlite` and `pnpm firmware:widgets` with the builds mounted read-only. Independent SQLite reads of emulated flash passed integrity checks and matched the operands and results. The legacy revision 2 history survived migration. The tests rejected invalid and changed schemas, separated two app IDs, restored the ten newest rows after reboot, and verified erasure and slot reuse.
- In the local QEMU monitor on disposable storage, the SDK installed Rust Calculator revision 3 (6,261 bytes), saved 6 × 7, and updated to Go revision 4 (8,514 bytes). After switching from Rust Core to TinyGo, Calculator recalled 42 and added 8 to get 50. Updates reset write access. Choose **Enable saving** to persist new entries.
- Host tests exercised write failures, interrupted commits and corruption. The full local QEMU regression passed on both cores ([corresponding CI run](https://github.com/tasc-run/core/actions/runs/51656110706)), including 192 system frames and 91 Calculator frames per Core, eight app slots and 65,536-byte module replacement. The first 32 KiB main stack build ran short of heap during maximum-size replacement. The final images reserve 24 KiB and completed the same test. Both local services returned healthy. The monitor migrated the previous flash with a private backup and retained the NVS and app partitions byte for byte.
- Strict TypeScript checks, 181 Node tests, 12 manifest vectors, 36 generated public assets and the Astro build passed. [Web cd5c2d9](https://github.com/tasc-run/web/commit/cd5c2d9bb6f23330d1b33fd38f8a03258a979f58) passed [production CI](https://github.com/tasc-run/web/actions/runs/51656184420). All 57 live URL checks passed. Chrome and WebKit exercised the public catalog and simulator at 1,280, 393 and 320 px, including history, clipboard handling and keyboard-only input.

### QEMU memory and storage

| Firmware | Binary bytes before → after | Frozen local SHA-256 |
| --- | ---: | --- |
| Rust | 342,080 → 731,488 | `266763cee3125e8304e1dd75792af8390d4e730a4686a05861c145160e7a79b4` |
| TinyGo | 339,888 → 729,184 | `799205a2f4e8174ffa158449b3583439891f92568a1587170f90c1a9155a866c` |

Both cores reported a 19,352-byte peak in the SQLite allocator during writes and 9,760 bytes on restore. SQLite held zero bytes at each idle sample. The separate temporary image buffer used 8,224 bytes. The file occupied 2,048 bytes in a dedicated 256 KiB partition shared across eight slots. During the Rust-to-Go Calculator update the minimum free heap was 42,780 bytes. See the [baseline and measurements](https://github.com/tasc-run/core/blob/main/docs/sqlite.md).

### Repeated saves

The [44 local samples](docs/measurements/2026-12-24-sqlite.csv) cover 400 completed calculations. For each combination of Rust or TinyGo Core and Rust or Go Calculator, start with a clean flash, install the package directly and enable saving. Clear the display and calculate `n + 2` for n from 1 to 100. Sample `status` after the first result and every ten results. The initial empty database accounts for one extra image write. Check the ten most recent rows after restart. This extended run used a temporary variant of the [standard test](https://github.com/tasc-run/core/blob/336439482aaed656741fa38cb181428132cb20eb/tools/emulator/sqlite.mjs).

| Guest on either Core | Free heap after first result | Free heap at every sample from 10 to 100 | Lowest free heap |
| --- | ---: | ---: | ---: |
| Rust revision 3 | 159,620 | 159,488 | 130,152 |
| Go revision 4 | 146,532 | 146,400 | 117,064 |

All values are bytes. The last ten rows matched after restart on all four runs. These clean installations exclude the transient cost of a live update. The 132-byte change between the first and tenth result did not continue at subsequent samples. Long-term memory and endurance tests remain open.

These figures cover emulation. The database and migration backups are unencrypted. Check power interruption, flash endurance, latency and available memory on the first physical board. Keep QEMU images off physical hardware.

## Typed SQLite queries and migrations, 24 December 2026

[Core b527907](https://github.com/tasc-run/core/commit/b527907b5377a24f0cb37b387897c0b0cbddf1f2) and [Specs 6ce731e](https://github.com/tasc-run/specs/commit/6ce731e748244b2cc733aef25ef25f29b7940dee) add [typed Rust and Go queries](https://github.com/tasc-run/core/tree/main/sdk#versioned-tables-and-typed-queries) and versioned, additive migrations. SQL2 accepts up to four tables sharing the existing 512-byte data window. SQL1 remains readable. Calculator now keeps both the last ten operations and a completion counter. The counter starts at migration or the last clear. Browser hosts mirror the predicates over local rows. Only the firmware executes the SQL statements.

### Migration and persistence

- Tested the published SQL1 Rust firmware with Go Calculator revision 4 on disposable flash. Saved 6 × 7, rebooted that flash with SQL2 and updated to Rust revision 5 (6,621 bytes). The old result was available before granting write access. After enabling writes, updating to Go revision 6 (8,758 bytes) and switching to TinyGo Core, recalling 42 and adding 8 produced 50.
- Both cores also imported revision 2 private bytes. Independent SQLite inspection confirmed the version, exact rows, counter and integrity. An incompatible schema, version gap and downgrade were rejected. A separate app ID saw no history. Removing one database left the other intact. Host failure injection checked interrupted migration and recovery before the new reference was committed.
- A full 512-byte payload across four tables can exceed the old 8 KiB image limit. The final store can use the entire 16 KiB bank without changing partition offsets. A separate test app on each Core saved 128 rows (63, 63, 1 and 1), reopened the 9,216-byte version 4 file after reboot, selected the last matching row and passed an independent integrity check. SQLite peaked at 22,312 bytes during these writes.
- All six local firmware artifacts retained their hashes during the final checks. The local simulator and monitor were restarted. NVS, application and database partitions on the existing monitor were unchanged. The SDK previews worked in Chrome and WebKit. Local tests passed, including TypeScript checks, 189 Node tests, 12 manifest vectors, the Astro build, 192 system frames and 91 Calculator frames per Core. An earlier serial run timed out during a full-length Notes save. The repeat and the final full QEMU suite passed.
- [Web 4a1229a](https://github.com/tasc-run/web/commit/4a1229a840163bfcfc54ad755c97ff686f41e0b9) passed [production CI](https://github.com/tasc-run/web/actions/runs/51666848144). All 59 live checks passed, including the two new query modules and both downloads on both origins. Chrome and WebKit verified the catalog and simulator at 1,280, 393 and 320 px, plus simulated hardware keyboard input with touch disabled.

### Memory and repeatability

Run `TASC_DB_STRESS=1 pnpm firmware:sqlite` on compatible builds to include the 100-save loops. [52 samples](docs/measurements/2026-12-24-sql2.csv) cover 400 completed calculations and 40 queries after reboot. Free heap was stable at every tenth operation through 100. The ten newest results and the final counter matched on each run. After reboot, reading the ten rows left the image write counter at zero.

| Bytes, identical on both cores | SQL1 | SQL2 |
| --- | ---: | ---: |
| Calculator file | 2,048 | 3,072 |
| SQLite allocator peak during writes | 19,352 | 19,368 |
| SQLite allocator peak at restore | 9,760 | 10,288 |
| Free heap at every tenth Rust guest save | 159,488 | 157,884 |
| Free heap at every tenth Go guest save | 146,400 | 145,032 |
| Lowest free heap while replacing Rust with Go | 42,780 | 39,824 |

The query sequence peaked at 19,304 bytes inside SQLite. Live SQLite allocations returned to zero at every sample. Writes use a separate temporary 16,416-byte buffer. Restore uses the stored file length plus 32 bytes. Measured free heap includes the changed guest binaries and the full runtime. See the [detailed measurements](https://github.com/tasc-run/core/blob/main/docs/sqlite.md).

| Core | Firmware bytes | Frozen local SHA-256 |
| --- | ---: | --- |
| Rust | 733,680 | `e5cfbeb8c64b619fdbf28c14dfa6a5b8072f46b887abd42b65d1a149c17f343a` |
| TinyGo | 731,392 | `bb10033a18f15541838372f3673fd3c8c55e73d31b7389ae5eedc806c7733d50` |

[Core CI](https://github.com/tasc-run/core/actions/runs/51666812776) reproduces the standard tests on new builds. These measurements cover QEMU. Physical flash wear, power interruption and latency remain unverified. The data is unencrypted and these builds are for emulation only.

## Paged SQLite storage, 24 December 2026

[Core 0da75b1](https://github.com/tasc-run/core/commit/0da75b112e85b2e4161565377561a4247cdbe7cf) and [Specs 7712516](https://github.com/tasc-run/specs/commit/77125165f0cfe53eae904298357fe0e149a4fd69) add SQL3. A Rust or Go guest can select one of 2–8 logical pages. Each page contains up to 512 bytes across the same typed tables. Each query sees the selected page. Unsaved changes block page switches. Existing single-window apps still run.

[Ledger](https://github.com/tasc-run/core/tree/main/examples/ledger) stores 256 synthetic rows of 16 bytes each. [Try it in System Core](https://sim.tasc.run/core/?app=ledger). Select **8**, **Set**, **+1**, **1st**, reload and select **8** again. The first balance on that page should be `10000002251`. Browser storage is separate from the SQLite file in local QEMU.

### Persistence and memory

From Workspace, build both cores once with `pnpm firmware:test`. Run `pnpm firmware:pages` or `TASC_DB_STRESS=1 pnpm firmware:pages` against read-only images. The [92 measurements](docs/measurements/2026-12-24-sql3.csv) cover the extended run.

- Installed Rust v1 (1,732 bytes) and Go v2 (3,858 bytes) independently on each Core. Each filled eight pages and edited three selected rows. Each also made 100 additional single-row edits, alternating pages. An independent host SQLite connection compared all 256 rows and ran an integrity check on the stored image at the checkpoints.
- Rebooted each app, ran typed queries in nonsequential page order, updated Rust to Go on shared disposable flash and switched Core in each direction. All 128 checked queries returned the expected balances. The read sequences left both database banks byte-identical.
- Read-only changes blocked page switches until the first saving grant. A failed stage or commit left the prior checkpoint readable in the host tests. A deliberately dense four-table layout reached the physical bank limit, preserving three complete logical pages in a 13,312-byte file. The storage and pager tests passed with AddressSanitizer and UndefinedBehaviorSanitizer.
- The guest window stayed at 512 bytes while the logical data reached 4,096 bytes. The SQLite file grew from 2,048 to 7,168 bytes during filling and to 8,192 after editing. The window size excludes the page-zero copy, cursor, stack and SQLite cache. A successful save still copies unchanged file blocks to the inactive bank. See [the storage design](https://github.com/tasc-run/core/blob/main/docs/sqlite.md#paged-access-with-ledger).

| Bytes, identical on both cores | Ledger Rust | Ledger Go |
| --- | ---: | ---: |
| Free heap at fills 1 and 8 | 175,852 | 165,428 |
| Free heap at every tenth additional edit | 175,720 | 165,296 |
| Lowest free heap through 100 extra edits | 158,540 | 148,116 |
| SQLite allocator peak through writes | 16,200 | 16,200 |
| SQLite allocator peak on cold restore | 10,472 | 10,472 |
| SQLite allocator peak after querying | 19,248 | 19,248 |

SQLite returned to zero live allocations at every sample. These figures apply only to this workload. The physical T-Deck Pro still needs power-loss, latency and wear testing. App files and recovery copies are unencrypted. Both images are for emulation only.

| Core | Firmware bytes | Frozen local SHA-256 |
| --- | ---: | --- |
| Rust | 739,104 | `cbc860c496f31d74fdbf4611e12f4df4772be2d35b07dc8d97b087a7286292ff` |
| TinyGo | 736,816 | `1db449e1e6877893b8a3b90e4ff5e92d42f50eebfb2e96c8694fb55af33c0eb9` |

### Integration checks

All six frozen artifacts retained their hashes. The local emulator and simulator restarted with the new packages. The existing monitor’s NVS, app and database partitions remained byte-identical. An isolated monitor exercised the App Manager from Chrome, including the Rust-to-Go update and TinyGo restart. The standard QEMU smoke suite passed, including 192 matching system frames and the separate 91-frame Calculator comparison per Core. Host checks covered 178 Node tests across six repositories and 12 manifest vectors. [Core CI](https://github.com/tasc-run/core/actions/runs/51678701765) rebuilds the images and runs the normal paged test.

[Web 3ccf5c8](https://github.com/tasc-run/web/commit/3ccf5c80ab321f7b606861bd15258d1d14f1c430) passed [production CI](https://github.com/tasc-run/web/actions/runs/51678744994). All 61 public asset checks passed. Chrome and WebKit verified Ledger and Calculator on the public simulator at 1,280, 393 and 320 px.

## SQLite capacity and flash writes, 25 December 2026

[Core 5d9344c](https://github.com/tasc-run/core/commit/5d9344c8b9ae61307d76f6dc9a13ed715099d4a3) and [Specs 597c794](https://github.com/tasc-run/specs/commit/597c7945cdb71a9e9e2043d2d3772bd5537a05a4) extend SQL3 to 64 logical pages. A guest sees one 512-byte window across its tables. A schema can describe up to 32 KiB of packed data. The SQLite file has a separate 64 KiB limit including the schema and B-tree overhead. Existing apps retain their declared page count across updates. The public Ledger demo still uses eight pages.

The new `appblocks` partition occupies 1.5 MiB of previously unallocated flash. Each of eight slots gets two 96 KiB zones. Core appends changed 1 KiB blocks, verifies them and commits a block map and file digest in NVS. A rotation copies the live blocks to the other zone. The prior zone stays available until the new record is confirmed. See the [storage and recovery contract](https://github.com/tasc-run/specs/blob/main/decisions/0007-private-sqlite.md#checkpoint-and-recovery).

### Capacity and recovery

- Run `pnpm firmware:test` to build both images, then `pnpm firmware:capacity` on disposable flash. On each Core the [separate capacity app](https://github.com/tasc-run/core/tree/main/examples/ledger/capacity) filled 64 pages of 32 records each. We updated the Rust package to Go, changed a balance on page 33 a further 32 times and restarted. A host reader reconstructed the file from the committed NVS map, ran SQLite’s integrity check and verified all fields of all 2,048 rows. Browsing and typed queries left the database unchanged. Removal cleared the slot.
- Both cores produced a 44,032-byte file. The 32 edits programmed 107,520 B and erased 98,304 B including one rotation. The first edit wrote 2,048 B. SQLite peaked at 19,248 B with zero bytes retained at all [30 samples](docs/measurements/2026-12-25-capacity.csv). The lowest recorded free heap was 64,284 B during the package update. Counters reset at reboot. These readings come from the capacity app.
- A separate upgrade test used a copy of an earlier eight-page SQL3 virtual device with 32 synthetic Ledger balances. The launcher preserved a byte-identical recovery copy. Opening the file and granting access without changes left both database areas intact. The first edit migrated the file. TinyGo reopened it after Rust and all 32 balances matched, including the updated value of `10000002252`.
- Host tests covered an interrupted append, rotation during a save, NVS failure, corrupted maps and app isolation. A dense four-table layout reached 62,464 B after 22 saved windows. The next save failed safely and all 22 windows reopened. The database tests also passed with AddressSanitizer and UndefinedBehaviorSanitizer.

### Writes and memory

Run `TASC_DB_STRESS=1 pnpm firmware:pages` to repeat the eight-page Ledger workload. The comparison used [Core 0da75b1](https://github.com/tasc-run/core/commit/0da75b112e85b2e4161565377561a4247cdbe7cf) with byte counters added and the same direct QEMU launch as the new build. Each version produced 92 samples. After the eight fills and three edits, subtract the `edited` counters from `edit-100`. The [eight comparisons](docs/measurements/2026-12-25-flash.csv) cover Rust and Go guests on both cores.

| Ledger, per 100 single-row edits | Previous snapshots | Mapped blocks |
| --- | ---: | ---: |
| Database bytes programmed | 819,200 | 216,064 |
| Database bytes erased | 819,200 | 196,608 |
| File size at edit 100 | 8,192 B | 7,168 B |
| SQLite peak through edit 100 | 16,200 B | 15,656 B |
| Free heap at edit 100, Rust guest | 175,704 B | 175,072 B |
| Free heap at edit 100, Go guest | 165,280 B | 164,648 B |

Each pairing programmed 73.6% fewer bytes and erased 76% fewer bytes, including two rotations. Free heap was stable at ten-edit intervals, 632 B lower with the new implementation. The result includes the effect of only updating changed rows in SQLite.

Calculator uses a different write pattern. The [104 samples](docs/measurements/2026-12-25-calculator.csv) come from `TASC_DB_STRESS=1 pnpm firmware:sqlite`. Each run started with an empty database and saved 100 calculations. Including the initial checkpoint, both layouts programmed 310,272 B across 101 writes. Updating the history and its counter touched all three file blocks. Erased bytes fell from 409,600 to 294,912 (28% less). Peak SQLite allocation through the saves fell from 19,368 B to 16,920 B. After reboot, all ten recent calculations and the counter survived, with ten read-only queries and zero additional database writes. These results held for both guests on both cores.

The counters cover writes and erases requested by the database driver. NVS, package traffic, reads and hardware wear are outside the measurement. Check write latency, power loss, fragmentation and endurance on a physical T-Deck Pro before setting production limits.

### Verification and deployment

An early run was discarded because ESP-IDF rebuilt sources on restart. Frozen sessions now launch QEMU directly. The final Rust and TinyGo binaries were 738,880 B and 736,608 B. All six firmware, ELF and flash image hashes stayed unchanged for each comparison build. One concurrent Calculator run stopped before the UART acknowledgement. Its isolated rerun passed both Core suites, including history, clipboard, migration, rollback and cross-boot checks. The local monitor and simulator are healthy. The monitor’s `.pre-appblocks` backup matches the original image with owner-only permissions. Existing NVS, installed package and legacy database partitions remained byte-identical after the upgrade.

`pnpm check` passed, including 146 Core tests and 12 compatibility vectors. The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51685985777) passed on both cores, including the 64-page update, restart, independent integrity check and removal. GitHub archived both builds in the QEMU-only artifact without writable device storage. [Web 70ac661](https://github.com/tasc-run/web/commit/70ac6611d903fa71ebad6c62b49f5a6b9e2d8869) passed 31 local tests and its [Cloudflare deployment](https://github.com/tasc-run/web/actions/runs/51686016338). All 61 public asset checks passed. Chrome at 1,280 px and WebKit at 393 and 320 px verified Ledger, Calculator and the UI catalog. The [published guide](https://docs.tasc.run/) describes both capacity limits. We also loaded the separate capacity packages into the public widget host in isolated Chrome and WebKit sessions. Both browsers preserved all 2,048 entries across reloads, a guest change and 32 edits. Public simulations use browser storage. QEMU remains local. The post-deployment `pnpm github:verify` check reported zero configuration differences and made no changes.

## Contacts, 25 December 2026

[Open Contacts](https://sim.tasc.run/core/?app=contacts) · [Guide](https://docs.tasc.run/#contacts) · [Rust, Go and TSX](https://github.com/tasc-run/core/tree/main/examples/contacts) · [Roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md)

[Core 056d18d](https://github.com/tasc-run/core/commit/056d18d8cc2e81f49b6d34fea4f698b19dcf0068) and [Specs 9c6c1ab](https://github.com/tasc-run/specs/commit/9c6c1ab8cc7c378d6548308c3bdbe1a8fda69279) add an experimental address book on the existing SQL3 ABI. Rust v1 (5,918 B) and Go v2 (8,880 B) rebuilt byte for byte from the published sources. They share the same app ID, native TSX view and private schema. Each release works on both the reference Rust Core and experimental TinyGo Core.

Use synthetic data only. The browser keeps an unencrypted local copy per origin. Local QEMU stores a separate, unencrypted SQLite file per installed app. Updating requires a new saving grant. Uninstalling clears that app’s database. SDK previews are volatile. This experiment covers neither account sync nor importing personal contacts.

### Local verification

- Run `pnpm firmware:contacts` with both SQL3 builds available. The default 17-record test crosses a page boundary. `TASC_DB_STRESS=1 pnpm firmware:contacts` fills all four pages. Both commands passed on both Cores with separate temporary devices. The six local firmware, ELF and initial flash files matched their pre-test hashes. The monitor’s existing flash was also unchanged when the local services were refreshed.
- The full run rejected entry 65, searched by name and number, wrapped around the directory and cancelled a draft without changing the saved bytes. The Rust-to-Go update kept the records. The test edited both fields in slot 17, copied its number, rebooted, found the edit, cancelled a deletion, then confirmed it and reused the slot. The opposite Core reopened the same database without a write. Node ran SQLite integrity checks and compared the packed rows independently. Removal erased the private database area.
- A separate local variation used 64 names and numbers of 16 bytes each. Both Cores passed the same checks, including finding the last entry by its full name with both releases. The table below reports the standard stress run.
- An early build exceeded the interpreter budget during search. The guest now examines at most four candidates per search step. A separate input failure exposed the serial line limit. The monitor splits long field input into chunks of up to eight bytes. After a focus fix and a fresh disposable monitor session, Chrome passed rapid typing, update, editing, search, reboot and a Core switch in QEMU. The Rust and Go SDK previews both accepted and found a sample entry.

### Memory and writes

The [22 samples](docs/measurements/2026-12-25-contacts.csv) cover the full run in both directions. Each row represents a point in the current boot. Heap and task-stack minima include earlier operations in that boot. The counters cover database-driver activity only.

| Measurement in local QEMU | Rust Core | TinyGo Core |
| --- | ---: | ---: |
| Guest window / packed payload | 512 / 2,048 B | 512 / 2,048 B |
| SQLite file with 64 records | 5,120 B | 5,120 B |
| SQLite allocator peak | 15,680 B | 15,680 B |
| Free heap at record 64 | 159,828 B | 159,828 B |
| Free heap after the Go update and edit | 143,284 B | 143,284 B |
| Lowest free heap observed | 40,608 B | 40,608 B |
| Lowest task stack remaining | 5,360 B | 5,360 B |
| Programmed / erased during fill | 136,192 / 98,304 B | 136,192 / 98,304 B |

Both runs recorded one zone rotation during filling. SQLite reported zero outstanding allocator bytes at every sample. These readings describe the tested emulated workload. Physical display, keyboard, timing, power loss and flash endurance still require the board.

### Simulator and publishing

[Web 6e64e4a](https://github.com/tasc-run/web/commit/6e64e4a6e5de50c8828e0e3e2c0790ecb87cb904) passed its [production workflow](https://github.com/tasc-run/web/actions/runs/51754575303). All 63 public targets matched the local build. Chrome at 1,280 px and WebKit at 393 and 320 px passed a 17-entry test including touch or keyboard input, filtering, guest and Core changes, editing, reload and deletion. The virtual keyboard accepted Shift, Alt, digits and Enter on both engines. A separate Chrome test filled 64 records with 16-byte fields, checked synthetic copy and paste events, rejected overflow and recovered the last entry after reload. Ledger and Calculator passed regression checks at all three widths.

`pnpm check` passed, including 153 Core tests, 31 Web tests and 12 compatibility vectors. The changed TypeScript modules also passed the strict compiler check. The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51754361315) passed after building both images in CI and running the 17-record Contacts test with those images frozen. Both app packages in the 9,000,055-byte QEMU archive matched the simulator releases byte for byte. The archive passed its integrity check and contained no local monitor flash or standalone SQLite files. `pnpm github:verify` reported zero drift and zero writes after publication.

## Calendar and device time, 25 December 2026

[Open Calendar](https://sim.tasc.run/core/?app=calendar) · [Set the clock](https://docs.tasc.run/#date-time) · [Implementation guide](https://github.com/tasc-run/core/blob/main/docs/calendar.md) · [Service contract](https://github.com/tasc-run/specs/blob/main/decisions/0008-calendar.md)

[Core b783da1](https://github.com/tasc-run/core/commit/b783da1af70df4cfd9aba3e81a38bd07582fa562) and [Specs 2301db3](https://github.com/tasc-run/specs/commit/2301db3151fe68a2063f1524243560ee6dd0a6ed) add a system calendar to the sixth Home row and Date & time to Settings. The system owns the clock, appointment records and alarm selection. Other installed apps keep their existing slot and permissions. This release requires an updated firmware pair. It adds no guest access to calendar data.

- Each system store holds 16 appointments in 512 bytes, with a separate clock preference record. Appointments are UTC instants. The UI displays local time and accepts a 14-character printable ASCII title. Alarms can be off, at the start, 10 minutes early or one hour early.
- In manual mode the device persists a time difference from the host and a fixed UTC offset. Automatic mode accepts time and position from a simulated GPS receiver. No location permission is requested. The offline resolver covers test areas around Rome, Milan, Paris, Berlin, London and Tokyo. Unmapped positions use the configured fallback offset. No fix or blocked sensors use host UTC and the fallback.
- Reminders appear inside Tasc. A banner opens the appointment from Home. A compact bell leaves edit controls available. Missed reminders are checked on resume. The browser does not deliver system notifications after tab closure. Data is local and unencrypted. Use invented appointments only.

### Verification

Run `pnpm firmware:test` to prepare both images, then `pnpm firmware:calendar` on read-only builds. All synthetic appointments were entered on disposable QEMU devices or isolated browser contexts.

| Local result | Rust Core | TinyGo Core |
| --- | ---: | ---: |
| Firmware executable | 750,144 B | 747,824 B |
| Browser Core module | 9,225 B | 9,246 B |
| Calendar and clock frames matching the browser byte for byte | 56 | 56 |
| Existing system frames matching the browser | 197 | 197 |
| Appointments retained across the capacity test | 16 | 16 |

- The [shared test](https://github.com/tasc-run/core/blob/main/tools/emulator/calendar.mjs) checked leap day, rejected invalid dates and times, changed the manual clock, rebooted, injected a separate GPS time, blocked sensors and crossed a daylight saving transition. It then edited an appointment, cancelled deletion, signalled an alarm during an unsaved Notes preview, reopened it after restart, acknowledged it and verified deletion after a Core change. Both switch directions passed. All six firmware, ELF and initial flash hashes stayed unchanged during verification.
- Regression tests cover loss of the GPS fix while renaming an appointment, changing the reminder on an acknowledged item, invalid storage readback and millisecond wrap. A separate local capacity run on each Core rejected entry 17, slept across New Year, delivered 15 pending reminders in order and kept the sixteenth silent. A restart preserved all acknowledgements.
- The six supported centers matched the local Intl timezone data (2026e) in 10,800 checks per Core. The cases sampled every month from 2000 to 2099 and minutes around European seasonal transitions. Future rule changes still require an update.
- Chrome at 1,280 px and WebKit at 393 px drove the real local monitor through manual setup, typing, reminder delivery, reboot, a Core switch, acknowledgement, synthetic GPS and deletion. The existing monitor was backed up locally before updating the executable. Its NVS, app and database regions matched the backup byte for byte. The independent terminal image was unchanged.
- [Web dfafbff](https://github.com/tasc-run/web/commit/dfafbffac5ab0cf38deebd8bccad43f6784c850e) passed its [production workflow](https://github.com/tasc-run/web/actions/runs/51759455038). All 65 checked resources matched the build. Chrome at 1,280 px and WebKit at 393 and 320 px passed the public Calendar, Contacts, Ledger and Calculator exercises. The local Calculator script now locates its row by name after the launcher gained a sixth row.
- A real-minute trial left Home open without input. The public simulator displayed its reminder 346 ms after the boundary and the local monitor 938 ms after it. This was one observation on the test computer. It does not measure hardware wake latency.
- `pnpm check` passed with 165 Core tests, 31 Web tests and 12 compatibility vectors. The strict TypeScript check, Rust and Go host tests, native shell tests and UI build comparison passed. The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51759264357) passed after compiling both firmware variants. CI independently confirmed 56 matching Calendar and clock frames and 197 matching system frames per Core. GitHub published the 9,089,435-byte QEMU archive without local writable device storage. `pnpm github:verify` reported zero drift and zero writes.

A real receiver, RTC retention, deep sleep wake, energy use and panel latency remain unverified. [Core #1](https://github.com/tasc-run/core/issues/1) remains open.

## Organizer and installable apps, 25 December 2026

[Calendar](https://sim.tasc.run/core/?app=calendar) · [Clock](https://sim.tasc.run/core/?app=clock) · [Tasks](https://sim.tasc.run/core/?app=tasks) · [User guide](https://docs.tasc.run/#calendar) · [Service contract](https://github.com/tasc-run/specs/blob/main/decisions/0009-organizer.md) · [Storage and recovery](https://github.com/tasc-run/core/blob/main/docs/organizer-storage.md)

This release supersedes the earlier built-in Calendar described above. [Core 117d087](https://github.com/tasc-run/core/commit/117d0873e33e490784695de7b5884ad6635f89e1) supplies scheduling, category access, local reminders and shared storage. Home opens Organizer. Calendar (16,315 bytes), Clock (15,753 bytes) and Tasks (13,668 bytes) ship as separate Rust WebAssembly packages. Both Rust and TinyGo Core accept the same files. The SDK generates service bindings for Rust and Go.

- Calendar offers list, month and week views, Unicode titles and recurrence. Clock provides alarms, timers, a session stopwatch and five world clocks. Tasks supports untimed items, deadlines, reminders and completion.
- Settings includes English and Italian, display formats, first weekday, category priority, quiet mode, simulated wake and per-release access. Other system screens still use English. The GPS lab and offline rules use 444 reference points with approximate coverage. A closed browser cannot wake for an alert.
- Firmware migrates the former 16-slot agenda into a system SQLite store. The three categories share 32 slots with up to 79 UTF-8 bytes per title. Browser storage is separate. Both prototypes are unencrypted. Use invented data. Users can keep a local installation. Removing an Organizer package preserves the records.

### Verification on frozen firmware

After a runtime upgrade, both QEMU builds ran with read-only build mounts and disposable test flash. The first SQLite regression run exposed insufficient contiguous memory during a legacy Calculator upgrade. The app manager now retries an allocation failure once after releasing the foreground VM. The previous bank remains selected until commit. Finish edits before changing packages.

| Local measurement | Rust | TinyGo |
| --- | ---: | ---: |
| Firmware image bytes | 808,512 | 806,240 |
| Organizer frames identical to simulator | 113 | 113 |
| Additional matching system UI frames | 197 | 197 |
| Free heap at Organizer sample, bytes | 90,172 | 90,172 |
| SQLite allocation peak, bytes | 19,416 | 19,416 |
| Minimum free heap reported, bytes | 52,620 | 52,620 |
| Remaining task stack reported, bytes | 15,200 | 15,200 |

- The Organizer trace exercised installation, consent, Unicode, recurrence, time changes, reminder delivery, wake, revision changes, removal, reinstallation, SQLite integrity and restart under the other Core. The firmware binaries, ELF files and base flash images retained all six SHA-256 digests. Measurements describe this trace only.
- Both builds passed the App Manager, Calculator, SQL1 migration, multi-page SQLite, 2,048-row capacity and Contacts checks. Host tests covered recovery, corruption, category isolation, permissions and daylight-saving transitions.
- On the local monitor, the verified private pre-upgrade backup is `.qemu/screen.bin.pre-organizer`. The two Notes packages and all three Organizer packages are present after restarting with the final Rust image. No personal grants were added. Terminal flash remained unchanged. QEMU is local only.
- [Web 8827e8f](https://github.com/tasc-run/web/commit/8827e8fbcb512bcdf1bb5853045b719d67202036) passed the [production workflow](https://github.com/tasc-run/web/actions/runs/51778502701). The release check compares 70 public targets including the package bytes and shared Wasm service. In an isolated Chrome session at 320 px a sample appointment survived Rust to TinyGo, removal, reinstallation and reload. The same browser session exercised the stopwatch, world clocks, Tasks completion and Italian preferences. A second run on WebKit at 393 px confirmed the Calendar handoff, Clock, Tasks and Italian preferences. Both mobile layouts fit their viewport.
- Workspace checks passed with 181 Core tests, 32 Web tests, ten additional repository tests and 12 compatibility vectors. The simulator and monitor entrypoints passed strict TypeScript checking. The public asset check matched 48 synchronized files.
- The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51778308736) passed after the memory fix. GitHub Actions reproduced both 113-frame traces, the SQLite upgrade and the measurements above. The [QEMU artifact](https://github.com/tasc-run/core/actions/runs/51778308736/artifacts/17846897023) passed an archive integrity check. Each included base flash image contains its matching firmware. The three Organizer packages match the reviewed local files. The archive excludes monitor and terminal storage. Physical GNSS, power use, flash endurance, e-paper and hardware wake still require [Core #1](https://github.com/tasc-run/core/issues/1).

### Portable data at the Organizer release

[Draft 0003](https://github.com/tasc-run/specs/blob/main/rfcs/0003-portable-cartridges.md) separates where a package runs from where each calendar, notebook, task list, photo library, map or database lives. It retains optional installation and covers portable, local and mixed data, permissions on a second device, removal, interruption and recovery. The first implementation followed in the [virtual cartridge release](#virtual-cartridges-25-december-2026).

## Virtual cartridges, 25 December 2026

[Open the cartridge lab](https://sim.tasc.run/core/#cartridge-lab) · [Walkthrough](https://docs.tasc.run/#virtual-cartridges) · [Local reproduction](docs/index.md#virtual-cartridges) · [Format and failure model](https://github.com/tasc-run/specs/blob/main/decisions/0010-virtual-cartridges.md)

[Core e89b105](https://github.com/tasc-run/core/commit/e89b105899332195952392f22935c2b388ab7458) and [Specs 1aaade8](https://github.com/tasc-run/specs/commit/1aaade85886c027fde3f09c95e2339a5eb5f8df3) implement a first subset of [RFC 0003](https://github.com/tasc-run/specs/blob/main/rfcs/0003-portable-cartridges.md). Device A and Device B have independent storage. Each can boot Rust or TinyGo. The virtual cartridge travels separately.

- Calendar, Clock and Tasks can run directly from reviewed packages without using installation slots. A local installation remains available after ejection. To use an installed app with a portable agenda, clear **Use cartridge apps** and keep **Portable agenda** selected. Eject before managing local packages in QEMU.
- **Portable note** connects bundled Notes to one note of up to 512 UTF-8 bytes. The agenda has 32 shared records. Each insertion requires fresh approval for portable Organizer access. Read-only mode offers **Read** and blocks changes to portable records. Ejection restores local data and reminder delivery.
- A `.tascart` file carries the packages, its note and agenda, and up to 32 attachments. Source switches select what to open. An export includes the entire cartridge. The encoded image is limited to 3 MiB and each attachment to 1.5 MiB. Photos, maps and consistent SQLite exports travel as files. The first virtual release covered passive attachments. [Direct Calculator database access](#portable-sqlite-history-25-december-2026) followed separately. Automatic merge and synchronization remain open. Use synthetic data. Storage and exports are unencrypted.

### Local and public verification

| Check | Result |
| --- | --- |
| Frozen QEMU | `pnpm firmware:portable` passed Rust A → TinyGo B → Rust A and TinyGo A → Rust B → TinyGo A. Each run used two disposable 4 MiB flash images, direct launch, fresh grants, blocked writes, a browser Wasm edit, SQLite integrity checks and optional local installation. Both internal flash images matched byte for byte after portable-only sessions. All six local firmware, ELF and QEMU image digests held. |
| Runtime | The sampled free heap with Clock open was 58,416 bytes on each Core. This is a point measurement. Local Rust and TinyGo firmware left 22% and 23% of the app partition free respectively. |
| Regression | Both Cores matched 113 Organizer frames and 197 System UI frames each. App Manager passed all eight slots, a 65,536-byte guest, update and interruption recovery. Host tests covered malformed transfers, grant isolation, read-only media and recovery. Both Cores also passed Calculator, private SQLite migration and rollback, 2,048-row capacity and Contacts regression tests. |
| Browser → QEMU → browser | A Chrome export at revision 5 reached the isolated local monitor. Four writes on Rust A, TinyGo B and Rust A produced revision 9 with the same cartridge ID and map bytes. WebKit on the public simulator read the returned note and task at 393 px and rejected edits in read-only mode. Mobile Chrome also ran at 320 px. |
| Sample round trip | The local `Tasc-Esplora.tascart` fixture opened on Rust A and TinyGo B in QEMU. Both read one note, an appointment, an alarm, two tasks and three attachments without changing flash. On the public simulator, a task checked on A stayed checked on B. A note edited on B returned to A. Both devices showed their own local notes on eject. Chrome reported zero errors or warnings. |
| Monitor controls | Using the same fixture in Chrome, **Done** on Rust A produced revision 1. TinyGo B showed the completed task. **Undo** on B produced revision 2. A showed the restored task. Every field except the revision matched the original cartridge. Both flash digests were unchanged. |
| Existing devices | A private pre-upgrade backup was kept. After updating the local monitor, the original settings, package and database regions on A matched the backup. The separate terminal image was unchanged. No user flash or cartridge is part of the release. |

The workspace check passed 190 Core, 33 Web and 10 other repository tests, plus 12 compatibility vectors. The strict TypeScript check passed. The public sync covered 51 assets. [Web 1c26e02](https://github.com/tasc-run/web/commit/1c26e02c0d9c5abe12c2733e72d4c15bf475a380) passed the [production workflow](https://github.com/tasc-run/web/actions/runs/51794544823). All 73 live targets verified after deployment.

QEMU remains local for interactive use. The T-Deck Pro, physical cartridge transport, power loss during physical removal and recovery on real hardware remain unverified under [Core #1](https://github.com/tasc-run/core/issues/1).

## Portable SQLite history, 25 December 2026

[Open the cartridge lab](https://sim.tasc.run/core/#cartridge-lab) · [Walkthrough](https://docs.tasc.run/#portable-sqlite) · [Decision 0011](https://github.com/tasc-run/specs/blob/main/decisions/0011-portable-sqlite.md) · [QEMU trace](https://github.com/tasc-run/core/blob/main/tools/emulator/portable-db.mjs)

[Core 6cdf8b4](https://github.com/tasc-run/core/commit/6cdf8b4ee5a80976fb9c833b880ca0a02bf45b2d) added opt-in **Calculator history** to System Core and the local monitor. [Specs 484a0fd](https://github.com/tasc-run/specs/commit/484a0fdcb53276d24f3ce1a6ee9813f1b609b4e8) defines the database format. The [M3 roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md) distinguishes it from local storage and paged SQL3.

The executable stays on each device. The guest uses its existing SDK row window and typed queries. Core opens the private SQLite image on insertion and writes a new generation when a change is saved. The browser uses the same SQLite encoder and decoder compiled to Wasm. QEMU requires **Enable saving** for each insertion. Ejection restores local history. The first database write promotes an image from `TASCART/1` to `TASCART/2`. Export a backup before using it with older readers.

### Verification with two devices

| Check | Result |
| --- | --- |
| Frozen firmware | `pnpm firmware:portable-db` passed Rust A → TinyGo B → Rust A and TinyGo A → Rust B → TinyGo A. Each run installed Calculator Rust v5 and Go v6 on separate flash images and seeded different local histories. A cold boot, blocked writes, fresh permissions, stale revision refusal and a Wasm edit all passed. Portable sessions left the internal flash images byte-identical. All six boot image, ELF and firmware hashes were unchanged. |
| QEMU → public browser → QEMU | The local monitor saved 6 × 7 = 42 on A and 12 + 3 = 15 on B. In the public simulator, WebKit imported revision 3 and added 9 − 12 = −3 on A and 48 ÷ 6 = 8 on B. Both firmware Cores opened revision 5, read all four results in order and returned the exact same database and cartridge bytes. Independent SQLite checks confirmed integrity, schema version 2, four history rows and a counter of four. |
| Browser isolation | WebKit at 320 and 393 px produced identical exports. The flow without screenshot capture reported zero console errors. Playwright’s separate WebKit screenshot operation triggered a blocked inline style, reproduced by a single capture. The site policy was left intact. Chrome restored the original 7 + 1 and 5 × 5 local histories after eject, prevented a second tab from taking the mount and kept read-only calculations out of the database. |
| Limits | In a separate local QEMU run on each Core, twelve calculations left the newest ten rows after remount and a count of twelve. Clearing portable history left the local operation and device flash intact. |
| Regression | Both Cores passed the previous portable Organizer transfer, 113 Organizer frames, 91 Calculator frames, SQLite migration, rollback, private data isolation, update and removal. Strict TypeScript passed. Workspace checks passed 199 Core, 33 Web and 10 other repository tests plus 12 compatibility vectors. |
| Local update | The original monitor was idle on Home with no cartridge inserted. A private backup was kept. After the update, A’s settings, packages and database regions matched the backup. The terminal device and existing cartridge were unchanged. All example writes used isolated devices. |

### Memory and deployment

Both Cores returned the same samples. With the Rust Calculator package, local saving left 132,148 bytes free. Selecting only **Calculator history** left 126,924 bytes free after one calculation and again after twelve. The difference was 5,224 bytes. With the three Organizer packages, portable note, agenda and database all selected, the sample was 80,832 bytes free. The database occupied 3,072 bytes. SQLite reported a 19,368-byte peak and zero retained allocations in the portable sample. These are QEMU observations.

[Web 9707652](https://github.com/tasc-run/web/commit/970765264fc37767d41e4129014fabb5bf2cf20d) passed [production CI](https://github.com/tasc-run/web/actions/runs/51800803433). The workspace synchronized 53 public assets and verified 75 live targets including the SQLite module. The 592,034-byte Wasm module loads on demand and uses 1 MiB of fixed linear memory.

The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51800473884) passed both transfer directions on the published commit. It reproduced the 80,832-byte free heap sample, 19,368-byte SQLite peak and 3,072-byte image on Rust and TinyGo. The [QEMU-only archive](https://github.com/tasc-run/core/actions/runs/51800473884/artifacts/17855422891) matched the published SHA-256 digest `f2f212370bde9664033f2080c5acd74724ba9d84118f5fe7374f56a925f97957`. All 21 entries passed ZIP validation. Both 4 MiB images contained the corresponding firmware at `0x10000` and erased settings and application storage. Both Calculator packages matched the tested releases byte for byte. No device databases or cartridges were included.

At this stage only the two reviewed Calculator packages could use a portable database. The next section extends support to Contacts. Ledger stays local. Attachments remain passive. The app does not open arbitrary SQLite files or merge local and portable histories. Exported images are unencrypted. Physical media and T-Deck Pro measurements remain open under [Core #1](https://github.com/tasc-run/core/issues/1).

## Portable Contacts, 25 December 2026

[Two-device lab](https://sim.tasc.run/core/#cartridge-lab) · [Walkthrough](https://docs.tasc.run/#portable-contacts) · [Decision 0012](https://github.com/tasc-run/specs/blob/main/decisions/0012-portable-contacts.md) · [QEMU test](https://github.com/tasc-run/core/blob/main/tools/emulator/portable-contacts.mjs)

[Core f22aeca](https://github.com/tasc-run/core/commit/f22aecaed31ba59d8bce4e6f2e1b95205e2af3d6) adds a paged SQLite owner alongside Calculator. Contacts runs on each device. The guest sees one 512-byte window at a time. Four windows of 16 slots map to one SQLite file on the selected cartridge. An empty slot remains available for reuse without shifting other records. The browser and firmware validate the schema, records and canonical image. This extends the earlier Calculator-only experiment.

The first portable Contacts write upgrades the cartridge to `TASCART/3`. Back up the current export first. Older readers cannot open v3. A cartridge without Contacts still uses v1 or v2. Both databases can coexist. Each has a separate write grant in QEMU and a 16 KiB image limit. Local contacts and history are never merged into the portable databases.

### Evidence on independent devices

| Check | Result |
| --- | --- |
| Frozen firmware | `pnpm firmware:portable-contacts` passed Rust A → TinyGo B → Rust A and TinyGo A → Rust B → TinyGo A. The browser guest filled all 64 slots, then freed 17. A created a record there and rejected a 65th entry. B found it, edited 64 and removed 16. After a cold boot, A saw the changes, rejected writes in read-only mode and exported identical bytes. Separate local books and the flash hashes survived. |
| Public browser and local monitor | Local Rust A created Ada Demo at 17 and TinyGo B edited 64. Chrome and WebKit at 393 px imported revision 3. Browser A removed 16, B reused it for Lina Demo, then A found 16, 17 and 64 in read-only mode. Both browsers exported byte-identical revision 5 cartridges. The isolated QEMU monitor reopened this export on both Cores and returned the same database. Its TinyGo screen also showed 16 and 64 through the monitor controls. |
| SQLite | An independent reader verified all 64 positions, names and numbers, including leading zeroes, plus `PRAGMA integrity_check`. The demo file uses four 1,024-byte SQLite pages (4,096 bytes). File page count can vary independently of the SDK window count. |
| Two databases | With all sources selected and both fields filled to 16 characters for every slot, Contacts occupied 5,120 bytes and Calculator 3,072. On both Cores, changes to one left the other intact. The grants remained independent across app switches and expired on ejection. The two flash files did not change during the portable sessions. |
| Upgrade | On public WebKit at 320 px, the previous Calculator-only v2 example opened at revision 5. Creating a contact on A promoted it to v3 revision 6 without changing the Calculator image. B saved a calculation at revision 7 without changing the Contacts image. The older export was refused. The browser reported no horizontal overflow or console errors. |
| Memory | Both Core orders produced the same samples. With the Rust Contacts guest after filling slot 17, free heap was 80,044 bytes. With the Go guest after editing 64 and deleting 16, free heap was 63,500 bytes. Both reported 19,320 bytes peak SQLite allocation and zero live SQLite allocation after the operation. These are QEMU samples from different steps. |
| Regression | The Docker host suite, strict TypeScript checks, 207 Core tests, 33 Web tests, 12 compatibility vectors and 53 synchronized public assets passed. Separate frozen runs of `firmware:contacts`, `firmware:portable-db` and `firmware:portable` passed on both Cores. All six firmware digests matched before and after the runs. |
| Local update | The original monitor was idle on Home with no cartridge inserted. A private backup was kept. After the update, settings, app and database partitions on A matched the backup byte for byte. The original cartridge and terminal flash retained their hashes. The public exchange used separate disposable devices. |

[Specs 53696e0](https://github.com/tasc-run/specs/commit/53696e00cfc4c0756a3faf8a7280670b6ae3951d) updates the format and roadmap. [Web eb1d5ab](https://github.com/tasc-run/web/commit/eb1d5abc236217e18df01af814d697fb5a633997) passed the [production workflow](https://github.com/tasc-run/web/actions/runs/51808981319). The live verifier checked 75 targets.

The [firmware workflow](https://github.com/tasc-run/core/actions/runs/51808728312) passed on the published Core commit. Both Contacts traces reproduced the local heap and SQLite readings. The downloaded 21-file archive matched GitHub’s SHA-256 digest `ba0f26f9a0eb3e7740cc2a12a059d2a02e10638b989f20d84b498d7e25bdae7a`. Both 4 MiB emulator images contained the corresponding firmware at offset `0x10000` and erased settings and app partitions. The two Contacts packages matched the checked-in releases byte for byte. All 20 Workspace tests passed.

Only reviewed Contacts Rust v1 and Go v2 and Calculator Rust v5 and Go v6 can bind these databases. Ledger remains local. Names are trimmed printable ASCII. Phone numbers are digits with an optional leading plus sign. Both fields are limited to 16 bytes. Use synthetic data only. Storage is unencrypted. Physical cartridges, hardware removal and power-loss recovery still require validation.

## Secure Storage and microSD, 25 December 2026

[Try the protected simulator](https://sim.tasc.run/core/?secure=1#cartridge-lab) · [Walkthrough](https://docs.tasc.run/#secure-storage) · [Rust and Go SDK](https://github.com/tasc-run/core/blob/main/sdk/secure-storage.md) · [Storage decision](https://github.com/tasc-run/specs/blob/main/decisions/0013-secure-storage.md)

[Core 37922b5](https://github.com/tasc-run/core/commit/37922b5) builds on the private device and guest work in [89a7848](https://github.com/tasc-run/core/commit/89a7848) and [a56f4e8](https://github.com/tasc-run/core/commit/a56f4e8). Browser and local QEMU profiles A–Z have separate device codes. An independent cartridge code opens an encrypted export across devices. A guest works on the cartridge while the destination device stays locked. Only selected content saved to the cartridge travels. The standard profiles remain unencrypted. No automatic migration, automatic sync, divergent copy merge or code reset is provided.

### Local evidence

- The protected browser flow passed in Chrome and WebKit. A → B → C → A retained contact edits, refused the wrong code and opened the exported file in a fresh browser context. The same flow also passed against the public simulator in Chrome.
- `pnpm firmware:test` passed the host tests, 197 UI frame comparisons per Core against the simulator, cold restart, cross-boot and package lifecycle checks. An ESP-IDF-backed host test exchanged nine payload sizes from 1 byte to 3 MiB with Web Crypto. File tests covered read-only access, stale media, interrupted renames and backup recovery. The 3 MiB result measures the codec, not sustained card throughput.
- `pnpm firmware:secure` ran on two frozen images. Rust A → browser modules → TinyGo B → A and the reverse passed. The firmware authenticated the full encrypted image on a temporary FAT volume in PSRAM, validated selected content and returned encrypted replacements. Wrong device and cartridge codes, altered bytes and read-only writes were refused. The six ELF, application and QEMU image hashes stayed unchanged on two successive full runs.
- A separate end-to-end file check mounted an encrypted cartridge with a synthetic attachment on Rust (256 KiB) and TinyGo (1.5 MiB). Each saved a UTF-8 note containing escaped characters, ejected and reopened the export. Every attachment byte matched. The large transfer took over a minute on emulated serial.
- The local monitor transferred three contacts and a portable note across A → B → C → A. Rust on B and TinyGo on C changed only the cartridge. All three private flash hashes stayed unchanged during guest sessions. Private notes reopened after restart. A Rust app wrote a private SDK value and its Go update recovered it. Secret slots stay on the device.
- Development found a PSRAM digest failure, intermittent serial framing stalls and an interrupted build when storage filled. The new path hashes internal-memory blocks, waits for bounded UART acknowledgements and preserves transfer errors. The test runs above were repeated after the fixes. The regular monitor retained its private partitions, its cartridge and its terminal flash. The protected monitor uses a separate directory and loopback port 4179. The container health check now uses its configured port. The simulator and both monitors passed the local health checks.
- Workspace tests passed 20 checks. The cross-repository check passed 290 Core tests, 36 Web tests, ten other repository tests, 12 compatibility vectors and 59 public asset comparisons. Strict TypeScript checks passed. The [initial firmware workflow](https://github.com/tasc-run/core/actions/runs/51830994473) exposed loss of Calculator focus after rejection of an incompatible update. [Core fa24e2a](https://github.com/tasc-run/core/commit/fa24e2a) puts Wasm linear pages in PSRAM so small update checks can keep the live editor open. The original assertions passed for 91 Calculator frames per Core. One concurrent local stress run lost a UART frame. The isolated rerun passed, followed by the [complete firmware CI run](https://github.com/tasc-run/core/actions/runs/51832987146) including the guest sessions and both encrypted round trips. The local frozen-image suite also passed 64-page SQLite, 2,048 rows, Contacts, Calendar and portable databases in both directions.

### Hardware boundary

Both Rust and TinyGo compiled for `tdeck-pro-v10` and `tdeck-pro-v11`. All four board binaries were rebuilt after the Calculator fix. Each passed first enrollment, subsequent unlock, wrong-key rejection and nonblank legacy refusal on disposable QEMU flash. The Rust and TinyGo application images leave approximately 5% of the development application partition free. Run `TASC_BOARD=tdeck-pro-v11 pnpm firmware:board --core rust` with the matching revision and desired Core. This command only builds.

The [SDSPI driver](https://github.com/tasc-run/core/tree/main/firmware/drivers/cartridge) expects an existing FAT card and a protected export named `TASC.SEC`. It never formats physical media. The [UART utility](https://github.com/tasc-run/core/tree/main/tools/board) unlocks a board with its own code before asking for the cartridge code. Nine protocol tests passed. Guest boot is limited to the browser and QEMU. The trusted host and serial wire can see unlocked data. Secure boot, hardware key custody, protection from full-image rollback and an independent security audit remain open. Use synthetic data.

[Core #1](https://github.com/tasc-run/core/issues/1) remains open with a physical microSD checklist. No physical device was available. Check the actual flash layout, PSRAM mode, shared bus, keyboard, screen, memory headroom, removal and power-loss recovery before claiming board support. Preserve the baseline and a recovery path before any flash operation.

### Publication

[Specs 03a711c](https://github.com/tasc-run/specs/commit/03a711c) updates the decision and [roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md). [Web f4cdbed](https://github.com/tasc-run/web/commit/f4cdbed) passed the [production workflow](https://github.com/tasc-run/web/actions/runs/51831029089). Independent live verification checked 75 URLs, including the simulator, documentation, subsystem sites and their assets. Interactive QEMU remains local.

The [organization profile](https://github.com/tasc-run) and existing [welcome discussion](https://github.com/orgs/tasc-run/discussions/1) now link to the protected experiment and explain the hardware boundary. Public HTML and the open issue were checked after publication. Browser captures of the profile, guide and simulator at 393 and 1440 pixels showed no horizontal overflow. No new communication channel or duplicate issue was created.

## Offline travel and Field lab, 25 December 2026

[Core 35351f6](https://github.com/tasc-run/core/commit/35351f6) adds nine installable packages for five apps. Pack, Units, Trail and Mesh have Rust v1 and Go v2 releases. Find Me is a Rust guest on both cores. Together the nine packages occupy 36,839 bytes. The new device import required a generic firmware update. Each compatibility run used frozen images. [Workspace 1b2c8da](https://github.com/tasc-run/workspace/commit/1b2c8da) adds the local commands and updates the board checklist.

### What changed

- [Pack](https://sim.tasc.run/core/?app=pack) keeps a reusable 16-item SQLite checklist. [Units](https://sim.tasc.run/core/?app=units) converts distance, mass, temperature, volume and length without a network or saved history. The monitors share keyboard and clipboard rules. A full Pack list exposed an instruction limit in the Go guest. Its bounded update now passes on both firmware builds.
- [Trail](https://sim.tasc.run/core/?app=trail), [Mesh](https://sim.tasc.run/core/?app=mesh) and [Find Me](https://sim.tasc.run/core/?app=find-me) use the [device import](https://github.com/tasc-run/core/blob/main/docs/field-lab.md). Debug is off by default. Virtual GNSS and radio traffic stay within the local test. The browser has separate queues for Meshtastic and MeshCore and explicit delivery or loss between virtual devices.
- Find Me reviews the coordinates, requires a separate send action and checks the fix again. A changed, blocked, lost or expired sample withdraws a queued position. Firmware and the bridge check again before release. Field diagnostics omit message and coordinate payloads. Treat the unlocked console and the channel as public to anyone with access.
- The [USB tools](https://github.com/tasc-run/core/tree/main/tools/board/mesh/) include a pinned installer and terminal controls for the three field apps. Real transmission requires a separate radio companion and individual operator approval. Position sharing also requires a trusted external receiver, the dedicated opt-in and matching fresh data. MeshCore consumes the companion inbox and requires separate consent. No external radio or physical serial port was opened in these tests.

### Verification

- The workspace checks passed with 330 Core tests, 36 Web tests, ten tests across Specs, Registry, Link and Gateway, 20 Workspace tests and 12 cartridge vectors. Strict TypeScript checks and native firmware host suites passed. All four development builds compiled for V1.0 and V1.1 with Rust and TinyGo. These builds do not prove physical functionality.
- `pnpm firmware:travel` matched 524 browser and native frames on protected temporary flash. Both upgrade directions, app permissions, restart, clipboard, the full list and slot reuse passed. `pnpm firmware:field` exchanged eight short texts and four simulated position alerts across two independent QEMU devices. Serial samples also covered GPS loss before and after the firmware poll. Firmware partitions, input images and ELF digests matched after testing.
- The [first CI run](https://github.com/tasc-run/core/actions/runs/51847246377) stopped with a QEMU “Bad ram pointer” error on a warm restart after filling Pack. The same run had passed locally. [Core be3c659](https://github.com/tasc-run/core/commit/be3c659) keeps the warm restart with a temporary list and uses a separate process on the same flash to verify all 16 persistent rows. This exercises a cold boot without changing the product firmware. The original emulator failure could not be reproduced locally. The [full CI rerun](https://github.com/tasc-run/core/actions/runs/51850258296) passed, including all 524 frame comparisons, both mesh protocols, GPS-loss checks and the emulator artifacts.
- Separate local regression runs passed for the firmware lifecycle, Notes, Calculator, protected storage and guest cartridge transfers across three profiles.
- The terminal installer and controls ran against both QEMU builds with temporary UART streams. A separate disposable QEMU monitor accepted Mesh, Find Me and Units through App Manager. All three original loopback services were restored. QEMU remains local for interactive use.
- [Web 080908c](https://github.com/tasc-run/web/commit/080908c) passed [production deployment](https://github.com/tasc-run/web/actions/runs/51847285562). The 70-file simulator and Registry snapshot matched source. All 86 live targets matched the tested build. Playwright exercised the published five-app flow in Chrome at 1280 px and WebKit at 393 and 320 px. Signed-out checks found the links on the home page, documentation and GitHub profile with no missing images or horizontal overflow at 393 and 1280 px.
- [Specs 004439e](https://github.com/tasc-run/specs/commit/004439e), [organization profile 20855c0](https://github.com/tasc-run/.github/commit/20855c0), [welcome discussion](https://github.com/orgs/tasc-run/discussions/1) and [Core #1](https://github.com/tasc-run/core/issues/1) reflect the new experiments. The GitHub connector lacked issue write permission. The authorized CLI updated the existing checklist after comparing its body. The follow-up organization check reported zero drift and 29 public checks passed.

### Hardware boundary

The [board protocol](https://github.com/tasc-run/core/blob/main/docs/hardware/t-deck-pro.md) separates external companions from onboard components. Integrated radio and receiver drivers, display, keyboard, RF performance, physical delivery and recovery still require hardware. Find Me is experimental. It does not reach a monitored emergency service or confirm that anyone has read the message. Keep distress broadcasts disabled during bench testing.

## Onboard receiver and radio bench, 26 December 2026

[Core dd38c53](https://github.com/tasc-run/core/commit/dd38c53) separates native USB Serial/JTAG from the T-Deck Pro receiver pins. The board requests a fresh host challenge before accepting any key. A trusted cable and host are still required. QEMU keeps UART0. The [bench guide](https://github.com/tasc-run/core/tree/main/firmware/drivers/gnss/) and [blank record](https://github.com/tasc-run/core/blob/main/docs/hardware/run-template.md) cover each revision separately.

- Trail reads an opt-in onboard receiver through the existing device interface. Paired GGA and RMC samples supply automatic time. Tests cover invalid dates, loss, staleness, clock rollover, sensor denial, reader failure and disconnect timeout.
- The [companion bridge](https://github.com/tasc-run/core/tree/main/tools/board/mesh/) supports the onboard receiver or a separate wired GPS. An operator must enable and confirm a location broadcast. The final check consumes pending receiver data before authorizing a send. No real broadcast was attempted.
- With a mounted test cartridge, the radio probe requests status and detaches from shared SPI. A plausible reply cannot confirm the radio model or RF performance. Standalone mesh messaging remains unimplemented.
- [Location and safety](https://github.com/tasc-run/specs/blob/main/docs/location.md) separates local mesh sharing, Cospas-Sarsat and lost-device recovery. Tasc cannot contact emergency services. Apple Find My and Google Find Hub are design studies. No enrollment, certification, tracking or paid service was activated.

### Local and public evidence

- ESP-IDF compiled both physical PCB targets with each Core. Application binaries measured 1,010,384 bytes for Rust and 1,008,112 for TinyGo on each revision. USB is the sole configured application console. Four separate UART fixture builds passed protected enrollment, reboot, wrong-key rejection and nonblank storage refusal on disposable QEMU flash. The fixtures did not exercise USB, sensor drivers or physical media.
- The host suites passed for both cores, including injected receiver and radio errors. Two protected QEMU instances passed the Field lab checks on frozen images. Both Trail revisions read simulated fixes, the clock and Rome offset matched the input, damaged samples cleared location and physical board commands were refused. Mesh and Find Me passed both virtual network paths.
- Workspace checks passed with 338 Core, 36 Web, 20 Workspace and ten other repository tests, 12 cartridge vectors and 70 synchronized assets. Strict TypeScript checks passed for the board tools, simulator and monitor. Both local QEMU monitors restarted healthy.
- Updated the [public profile](https://github.com/tasc-run), [welcome discussion](https://github.com/orgs/tasc-run/discussions/1), [roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md) and [Core #1](https://github.com/tasc-run/core/issues/1). The issue remains open pending physical tests. The GitHub integration returned 403 on the issue edit. The authenticated CLI applied the checked body change and verified the result.
- [Core CI](https://github.com/tasc-run/core/actions/runs/51864774915) passed the full ESP32-S3 QEMU suite and saved the two emulator builds. Separate local regressions matched 113 Calendar frames per Core and 524 Pack and Units frames across browser and firmware. The read-only GitHub check confirmed all eight repositories with zero reported drift, plus the profile, pins, discussion, social previews and public site checks.
- [Web cd1998c](https://github.com/tasc-run/web/actions/runs/51865671875) deployed successfully. All 86 production comparisons passed. The [distress beacon](https://docs.tasc.run/#distress-beacons), [lost-device](https://docs.tasc.run/#lost-device) and [board bench](https://docs.tasc.run/#onboard-bench) sections were present in the live HTML.

## Nearby device recovery, 26 December 2026

[Core 7df1483](https://github.com/tasc-run/core/commit/7df1483) adds **Settings → Find my device** on Rust and TinyGo. [Link 47777d7](https://github.com/tasc-run/link/commit/47777d7) supplies two virtual phones on the ordinary local QEMU monitor. Both monitors and the browser simulator also offer the Tasc Link panel. [Workspace 798431a](https://github.com/tasc-run/workspace/commit/798431a) adds `pnpm firmware:finder`.

Discovery starts off. Approval is local, Reject has initial focus and the request expires 60 seconds after opening. Only a paired phone can scan. A ring ends on Stop, scan expiry or after 12 seconds. After 30 seconds away, the second phone can check for a separation warning and ring the virtual device. Sleep and sensor restrictions suspend discovery. Restart, switching devices and Forget clear the session. A cartridge never carries this association.

### Verification

- Rust and TinyGo WebAssembly agreed on 17,408 combinations of state, event and phone input. Both host suites passed, including timer rollover, denial and explicit resume. The workspace checks passed with 354 Core tests, 8 Link, 37 Web, 20 Workspace and 7 across Specs, Registry and Gateway, plus 12 manifest vectors and 71 synchronized assets.
- Two disposable protected QEMU profiles matched the WebAssembly renderer on 32 Finder frames each. Both rejected unauthorized scans, honored the separation delay, forgot the pairing on reboot and blocked guest access. The flash templates, application binaries and ELF files kept their original hashes. The local CLI test on port 4178 covered request, device approval, scan, denied second phone, ring and removal. The CLI endpoint refused protected port 4179. The monitor returned to Home with the association cleared.
- The full local smoke run matched another 197 system screens per Core and passed package updates and cross-boot persistence. The [first CI run](https://github.com/tasc-run/core/actions/runs/51913221627) revealed that the Calendar test still expected Preferences as the last Settings entry. [Core 68e0a20](https://github.com/tasc-run/core/commit/68e0a20) checks Finder, Preferences and Date & time in order. With the same binaries, Calendar matched 113 frames per Core and passed the cross-Core restart.
- [The next run](https://github.com/tasc-run/core/actions/runs/51914737619/attempts/1) stopped earlier in the suite. QEMU reported `Bad ram pointer` on a TinyGo warm restart after replacing one of eight App Manager slots. Three additional local runs of the TinyGo manager suite passed against the frozen image, including the eight-slot restart and firmware partition check. The emulator failure remains unexplained. No assertions were removed or skipped.
- The [complete CI rerun on the same commit](https://github.com/tasc-run/core/actions/runs/51914737619/attempts/2) passed, including the eight-slot restart, both 113-frame Calendar checks, all 64 Finder comparisons and the two emulator build artifacts.
- ESP-IDF compiled both physical board targets. Each revision produced 1,014,304 bytes with Rust and 1,012,128 bytes with TinyGo. Separate UART fixtures for V1.0 and V1.1 on each Core reported Finder off and blocked on initial enrollment and reboot in QEMU. No physical board was flashed.
- [Web ea53e1c](https://github.com/tasc-run/web/actions/runs/51913456458) deployed successfully. All 87 production comparisons passed. In [System Core](https://sim.tasc.run/core/?app=finder), desktop light mode at 1280 px and mobile dark mode at 390 px passed the virtual phone flows, including separation, return and restart. Disabling sensors or enabling battery saver interrupted discovery. Restoring access left it paused until explicit resume. The browser reported no script errors or horizontal overflow. The local monitor also passed touch navigation and ringing. These checks cover the displayed state. Physical audibility remains untested.
- Updated the [guide](https://docs.tasc.run/#lost-device), [roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md), [public profile](https://github.com/tasc-run), [welcome discussion](https://github.com/orgs/tasc-run/discussions/1) and Link repository description. Public profile checks at 1320 and 390 px found the simulator link, no broken article images and no horizontal overflow. `pnpm github:verify` reported zero drift across eight repositories.

### Limits

The two phone slots are synthetic inputs. They provide no authenticated identity, real Bluetooth presence or anti-tracking guarantee. Device ownership, protected keys, physical ringing, power measurements and real-world safety tests remain open. No Apple Find My or Google Find Hub integration or enrollment was attempted. [Find Me](https://docs.tasc.run/#find-me) remains a separate mesh experiment. [Core #1](https://github.com/tasc-run/core/issues/1) remains open.

## Tasc Find protocol and relay guides, 26 December 2026

[Tasc Find](https://tasc.run/find/) has its own page, a link in the opening section of [tasc.run](https://tasc.run/), an illustrated home section and an entry in Explore. The [standalone kit](https://github.com/tasc-run/specs/tree/7d606c4/find) in Specs contains an Apache-2.0 TypeScript relay, public synthetic JSON vectors, tests and instructions for independent implementations. The browser runs the same relay locally. It needs no Tasc OS, account, Docker, real location or radio.

The [international setup guide](https://docs.tasc.run/find/guide/) separates the serial exercise and forwarding model from the hardware and regulator references for [Europe](https://docs.tasc.run/find/europe/), the [Americas](https://docs.tasc.run/find/americas/) and [Asia and Oceania](https://docs.tasc.run/find/asia-pacific/). The [Italian edition](https://docs.tasc.run/find/it/) uses Italy as its worked example. These guides distinguish bench radios, a solar forwarding node, a witness, a powered gateway and proposed future tags. The nine country entries and EU overview are starting points for local verification.

### Implementation

- [Core f0d61a2](https://github.com/tasc-run/core/commit/f0d61a2) adds opt-in routing to Rust and TinyGo, the simulator and the separate [Tasc Node serial fixture](https://github.com/tasc-run/core/tree/main/firmware/relay). [Link 26e6116](https://github.com/tasc-run/link/commit/26e6116) seals one-use synthetic device and witness reports. [Gateway 71b2f37](https://github.com/tasc-run/gateway/commit/71b2f37) queues up to eight encrypted packets. [Workspace 825cc47](https://github.com/tasc-run/workspace/commit/825cc47) checks that the web copies of all five guides, relay and vectors match Specs.
- Updated the [protocol](https://github.com/tasc-run/specs/blob/main/docs/find-network.md), [roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md), [organization profile](https://github.com/tasc-run/.github/commit/1c77c00), [existing welcome discussion](https://github.com/orgs/tasc-run/discussions/1) and repository descriptions for Link and Gateway. GitHub verification checked eight repositories with zero writes and zero drift, plus the domain badge, avatar, eight previews, pins, discussion categories and public sites.

### Verification

- All 455 Node tests passed across Workspace, Core, Specs, Registry, Link, Gateway and Web. The shared UI checks, 75 public simulator and Registry files, seven Find sources and twelve cartridge vectors passed. A fresh standalone clone of Specs passed all seven relay tests without a package install.
- Both WebAssembly policies matched 102,400 input combinations. Local QEMU matched 32 Finder frames per Core. With `pnpm firmware:find`, each Core used five devices, two repeaters and a gateway with independent profiles. The host supplied the topology, fixtures, clock, encryption and queue. Consent, delayed delivery, disconnection, replay, expiry and unchanged frozen images passed.
- `pnpm firmware:relay` passed two-hop serial forwarding of sealed 60-byte and 125-byte packets, duplicate suppression, capacity, cold boots and flash integrity on Rust and TinyGo. The application images measured 149,248 and 149,344 bytes respectively. A separate replay of the public kit matched 64 serial replies on each QEMU build. Three steps that require advancing local uptime by 900 seconds ran only on the TypeScript clock. [Full Core CI](https://github.com/tasc-run/core/actions/runs/51924792295) passed.
- [Web ded94f1](https://github.com/tasc-run/web/actions/runs/51927745510) passed deployment and 97 production file comparisons. Browser checks at 320, 390 and 1280 pixels covered the homepage, Explore, the relay off state, enabling, expired and duplicate packets, byte-for-byte forwarding and reset. The five published guides passed desktop light and mobile dark checks. The mobile path from the opening link through the international guide, Italy and the Italian edition reached the simulator.
- On the public simulator, desktop Rust and mobile TinyGo each reported the disabled hop, then delivered through R1 and R2. A queued witness report arrived after five simulated minutes, expired at fifteen and could not cross a broken radio path.

### Limits

The public test exercises a relay contract with trusted age and hop metadata. Simulated positions and one-use tickets do not establish physical proximity or prevent unwanted tracking. No board, radio link, range, antenna, battery or solar installation was tested. Do not flash QEMU builds to physical hardware. Radio framing, admission, independent review, regional validation, anti-tracking safeguards and any Meshtastic or MeshCore adapters remain open. No Apple or Google network, real emergency response, public tracking server or automatic field forwarding is enabled.

## Standalone Tasc Find, 26 December 2026

[Tasc Find](https://find.tasc.run/) now has a [public repository](https://github.com/tasc-run/find) and a [browser relay test](https://find.tasc.run/#relay). An independent implementer can clone the kit and run the seven tests without Tasc OS, an account, a package install or a radio.

### Publication and compatibility

- [Find 1376087](https://github.com/tasc-run/find/commit/1376087) is the source for the protocol, reference relay, JSON fixtures and guides. It records provenance from Specs, Apache-2.0 for code, CC BY 4.0 for documentation and JSON vectors, and the separate brand policy. [Specs acf51d9](https://github.com/tasc-run/specs/commit/acf51d9) retains a frozen compatibility copy of the kit and links existing documentation paths and 31 section anchors to Find. The shared roadmap remains in Specs.
- Workspace [cd58bef](https://github.com/tasc-run/workspace/commit/cd58bef) and [804363f](https://github.com/tasc-run/workspace/commit/804363f) add the ninth checkout, GitHub configuration, project symbol, social card and source comparisons. Run `pnpm public:sync` in Workspace to refresh Web from Find. The site still deploys from tested Web commits on `main`.
- Configured the repository description, homepage, six topics, 16 shared labels, private vulnerability reporting and 1280 × 640 social preview. GitHub restricts pushes to `main` to `frnwtr`, enforces protection for administrators and disables force pushes and deletion. Updated the [organization profile](https://github.com/tasc-run/.github/commit/78a35d5) and four links in the [welcome discussion](https://github.com/orgs/tasc-run/discussions/1). The six pinned repositories retain their order.
- Attached only `find.tasc.run` to the existing Cloudflare `tasc-web` Worker and extended the public subdomain rewrite. The [international guide](https://find.tasc.run/guide/) links to [Europe](https://find.tasc.run/europe/), the [Americas](https://find.tasc.run/americas/), [Asia and Oceania](https://find.tasc.run/asia-pacific/) and [Italian](https://find.tasc.run/it/). The [original project page](https://tasc.run/find/), the [Docs entry point](https://docs.tasc.run/find/) and the five old guide URLs still serve the pages directly. Canonical links point to the new host.

### Verification and limitations

- [Find CI](https://github.com/tasc-run/find/actions/runs/51928868487) passed. Fresh public clones of Find and Specs each passed seven relay tests with matching reference bytes. Workspace tests and checks passed with 463 tests across eight suites, twelve cartridge vectors, seven Find sources and 75 public simulator and Registry files. GitHub verification reported zero writes and zero drift across nine repositories, including all nine preview images.
- [Web e3d2664](https://github.com/tasc-run/web/actions/runs/51929166162) passed tests, Cloudflare deployment and production checks. A second check compared 104 live files with the build. Node received HTTP 200 and the expected canonical link for all 13 new and legacy Find URLs. The default Python `urllib` client received Cloudflare 1010 (HTTP 403) on Find, the main site and Docs. Browser and Node checks succeeded. No site security settings were changed.
- Chrome checks at 320, 390 and 1280 pixels covered navigation from the home page, relay consent, expiry, unchanged 60-byte payload, duplicate suppression and reset. All five guides fit 390-pixel dark and 1280-pixel light layouts. Screenshots are in the local `output/playwright/domain-*` files.
- This publication changes distribution and documentation. Physical LoRa transport, regional validation, pairing and safeguards against unwanted tracking remain open. No field interoperability, emergency service or public tracking network is claimed.

## Contributors and first tasks, 26 December 2026

The [contributors directory](https://tasc.run/contributors/) is live. The homepage, Explore, footer, Docs, [Community](https://community.tasc.run/) and [GitHub profile](https://github.com/tasc-run) link to it. Each project symbol opens its own guide. Each repository also links to `CONTRIBUTORS.md` from its README.

- [Core](https://github.com/tasc-run/core/commit/39706cc), [Specs](https://github.com/tasc-run/specs/commit/47cdfc1), [Registry](https://github.com/tasc-run/registry/commit/e80dd22), [Link](https://github.com/tasc-run/link/commit/d67c540), [Gateway](https://github.com/tasc-run/gateway/commit/8b98701), [Find](https://github.com/tasc-run/find/commit/70ef68f), [Community](https://github.com/tasc-run/.github/commit/0acf80f), [Workspace](https://github.com/tasc-run/workspace/commit/34165aa) and [Web](https://github.com/tasc-run/web/commit/fa0ac6e) include public credits, a first exercise, an expected result and instructions for submitting work.
- The [first tasks](https://tasc.run/contributors/#start) point to the existing [cartridge UX question](https://github.com/tasc-run/specs/issues/1), [stale sync reply](https://github.com/tasc-run/link/issues/1), [browser relay exercise](https://find.tasc.run/#relay) and [physical board baseline](https://github.com/tasc-run/core/issues/1). Only the last requires hardware. No new issues, invitations or external outreach were sent.
- GitHub identified one public commit contributor, [@frnwtr](https://github.com/frnwtr), across the nine repositories. The [refresh command](tools/github/README.md#contributor-credits) excludes bots, anonymous records, emails and commit totals. The site reads a local snapshot. Run `pnpm github:contributors` before releases, review differences and use `--apply` to update local copies. The [recognition process](https://github.com/tasc-run/.github/blob/main/CONTRIBUTING.md#recognition) covers testing, translation, design and review outside commit history.

### Verification

- All 469 local tests passed, along with twelve cartridge vectors and the shared asset checks. Repeating the credits check reported no differences. Published GitHub verification reported zero writes and zero drift. Signed-out requests confirmed all nine rendered READMEs and guides, the GitHub contributor graphs, the organization profile link and the recognition guide.
- [Find CI](https://github.com/tasc-run/find/actions/runs/51934251008) and the [Web deployment](https://github.com/tasc-run/web/actions/runs/51934272208) passed. The independent production check matched 105 files. Chrome followed the home link at 320, 390, 1024 and 1280 pixels. Directory checks at 320, 390, 768 and 1280 pixels covered the nine guides, in-page links, Explore, light and dark themes and horizontal overflow. Local screenshots are in `output/playwright/*contrib-live-*.png` and `output/playwright/tasks-live-*.png`.
- The [Core workflow](https://github.com/tasc-run/core/actions/runs/51934248792) finished successfully, including the firmware and QEMU stages that were pending at the first publication check. The Core change touches only README.md and CONTRIBUTORS.md.

## Contributor campaign, 26 December 2026

Published four [help wanted issues](https://github.com/search?q=org%3Atasc-run+is%3Aissue+is%3Aopen+label%3A%22help+wanted%22&type=issues) after checking existing issues and pull requests. All four were open and unassigned at publication. Each gives setup commands, source links, acceptance criteria and a route to [Developer support](https://github.com/orgs/tasc-run/discussions/categories/developer-support). We reserved `good first issue` for work with confirmed mentoring.

| Issue | Contribution | Baseline from a clean public clone |
| --- | --- | --- |
| [Core #3](https://github.com/tasc-run/core/issues/3) | Check three invalid UTC separators in Rust and Go | 1 Rust and 1 Go test passed |
| [Core #4](https://github.com/tasc-run/core/issues/4) | Test HTTP 404 before compiling either WebAssembly Core | 14 tests passed |
| [Find #1](https://github.com/tasc-run/find/issues/1) | Explain the 899 and 900 second expiry boundary with synthetic packets | 7 tests passed |
| [Gateway #1](https://github.com/tasc-run/gateway/issues/1) | Test the order of five unknown records with an empty remote inventory | 3 tests passed |

These are baseline results. The requested changes are open for contributors. All four tasks run on a computer without a board or radio.

- The GitHub integration denied issue creation. The authenticated CLI created the issues after a duplicate check. The CLI lacked Projects access, so the signed-in GitHub web interface was used to add the four issues to [Tasc — Roadmap](https://github.com/orgs/tasc-run/projects/1). A reload confirmed `Ready`, the matching subsystem and `Host only` on each row. The three earlier entries were preserved.
- [Workspace](https://github.com/tasc-run/workspace/commit/bf73e1c) now distinguishes multiple tasks in the same repository. Repeating the roadmap dry run reported all seven issues unchanged. GitHub verification found no drift and made no writes across nine repositories.
- Signed-out checks found all four issues in public search, on the [organization profile](https://github.com/tasc-run), in the [Specs roadmap](https://github.com/tasc-run/specs/blob/main/docs/roadmap.md) and on the [Contributors page](https://tasc.run/contributors/#start). All 472 local tests passed. The [Web deployment](https://github.com/tasc-run/web/actions/runs/51939440359) succeeded and the live check matched 105 files. Browser checks followed the homepage to the tasks at 320, 390, 768 and 1280 pixels across light and dark themes. All four issue links were present with no horizontal overflow or page errors.
- The local outreach kit includes six drafts and a one-page handout in PDF and HTML. No external announcements or direct invitations were sent. Check each community's posting rules and current issue availability before sharing.

## Remaining checks

The M0 tooling plan also remains open. Workspace currently uses pnpm and Node scripts. The proposed Nx project graph and repository-specific agent workflows have not been implemented or verified.

1. **Webmail.** Cloudflare’s account dashboard and the private inbox use separate sign-ins. The inbox requires an Access code. Once signed in, open the test thread and check the Reply sender and recipient without sending a duplicate. The mail delivery test already passed.
2. **Hardware.** [Core #1](https://github.com/tasc-run/core/issues/1) links the [first-board protocol](https://github.com/tasc-run/core/blob/main/docs/hardware/t-deck-pro.md) and [blank record](https://github.com/tasc-run/core/blob/main/docs/hardware/run-template.md). The board is unavailable. Record observations with the as-received firmware before any flash. No hardware support is claimed.
