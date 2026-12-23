# Tasc M0 bootstrap report

**December 23–24, 2026 · Europe/Rome**

**Status — M0 remains open.** The domain is verified. Public website hosting, mail delivery and license selection still need resolution.

## Public identity

- [tasc-run](https://github.com/tasc-run) was an empty GitHub Free organization. Updated its display name to Tasc, location to Italy, website to https://tasc.run and description to “Open-source, modular, offline-first personal computing platform.” Checked the saved values through REST and in the public header. The founder’s personal profile was left untouched.
- Used the organization’s **Verified and approved domains** flow. The Free plan exposed the control. Added the single GitHub-generated TXT at `_gh-tasc-run-o.tasc.run` through Cloudflare CLI after checking existing records. Confirmed propagation, completed GitHub verification and checked the badge and API flag. No other DNS records or billing settings changed.
- No working mail route or MX was present. Public email remains empty. Publish the proposed address only after a real delivery check. There is no funding configuration, so there is no funding file.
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
- `pnpm test` passed 11 Workspace tests. `pnpm check` passed 34 sibling tests across Core (12), Specs (2), Registry (2), Link (3), Gateway (3) and Web (12). The 12 specification vectors passed. Registry → Core printed `field-notes: notes, clock`. Link → Gateway → Link matched the fixtures. These were local runs.
- Signed-out GitHub checks covered Light and Dark at 390 and 1440 px. The initial table scrolled horizontally on phones. Replaced it with a list, then verified the three embedded SVGs loaded and the article had no overflowing children. All 21 distinct non-fragment links in the profile body returned HTTP 200, including two rechecked after rate limiting. The header website is separate and remains unreachable. The public project returned HTTP 200 and showed the expected six fields and three issues.

## Web and device design

- [Web](https://github.com/tasc-run/web/commit/e117d8be8fd42a787e659d0cabd59eb4e8ad5ecc) now uses Astro 7.5.3 with static output. A frozen pnpm install and build produced `dist/index.html` and `dist/docs/index.html`. Both pages use one layout and a native theme selector. The only browser script initializes the preference before CSS. Astro diagnostics run separately with the check CLI reported no errors, warnings or hints.
- [Core](https://github.com/tasc-run/core/commit/58203c0308b87d55477648af773c370a0dd6c9e8) provides System, Light and Dark host previews for the same cartridge. The host supplies the system appearance. The fallback is Light. Foreground contrast is 11.33 to 1. The [control sheets](https://github.com/tasc-run/core/blob/main/docs/index.md#shared-controls) illustrate the status label, selector, action and list rows. [Workspace](tools/ui.mjs) generates the Web CSS variables from Core’s themes and control metrics. `pnpm ui:sync` regenerates them. `pnpm check` detects drift. Device rendering, input and the compiled UI remain planned.
- Before further CSS adjustments the Astro migration gave zero changed pixels in the four home screenshots at 390 and 1440 px. Then adjusted the manifesto’s contrast, the mobile label and the documentation code blocks. The technical drawing has a transparent background without a dot grid. The illustration, wordmark and eight subsystem images follow the selected appearance.
- On the final local preview, tested navigation and manual theme overrides against the opposite OS setting at 320, 390, 768, 861, 1024 and 1440 px. Both pages kept the preference without horizontal page overflow. The selector measured 112 × 44 px with a 14 px chevron inset, the primary action 212 × 44 px and the status marker 10 × 10 px. Checked keyboard focus, System mode and image loading. At 390 px with scripts disabled both routes followed the OS and hid the inactive picker.
- Local evidence lives alongside the repositories in `output/playwright/`. Screenshots include `public-{390,1440}-{light,dark}.png`, `roadmap-live.png`, `site-{390,1440}-{light,dark}.png`, `docs-{390,1440}-{light,dark}.png` and `core-both.png`. Only the GitHub profile and roadmap screenshots show public deployments. The website and controls were rendered locally.

## Open decisions

1. **Website.** The verified domain has no web origin. The profile points to the site sources until deployment. Choose an authorized hosting target, follow the [Web build instructions](https://github.com/tasc-run/web/blob/main/docs/index.md) and publish `dist/`. Verify HTTPS for `/` and `/docs/` before replacing the source link in the profile body. No website DNS record or deployment was created.
2. **Email.** Confirm a working mail route and real delivery before changing [Organization settings](https://github.com/organizations/tasc-run/settings/profile) → General → Public email. The proposed address has been withheld.
3. **License.** No project license existed. No license was granted on the founder’s behalf. Decide terms for code, data and brand assets, add the applicable files in each repository and update the public notices. Third-party tooling and fonts remain under their own terms.
4. **Device.** Hardware validation is tracked in Core #1. All runtime and UI evidence at this stage is host-side.
