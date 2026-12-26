# Maintaining tasc-run

Use Node.js 22.23.4 or newer, pnpm, GitHub CLI signed in to github.com as an active owner of **tasc-run**, Git and ImageMagick 7. Check out the siblings first as described in [local development](../../docs/index.md). Commands run from Workspace. Do not put credentials in the repository.

| Command | Scope |
| --- | --- |
| `pnpm github:main` | Verify the push allowlist and protection of `main` in all nine repositories. Append `--apply` to protect unprotected branches only. Conflicting rules stop the run. |
| `pnpm github:doctor` | Read the organization, role, repository settings, topics, private reporting and labels. |
| `pnpm github:bootstrap` | Preview the additive plan, including missing public repositories. Append `--apply` to execute. Populate sources through reviewed Git commits. |
| `pnpm github:sync` | Preview missing metadata on existing repositories. Append `--apply` to fill empty values, enable private reporting and community Discussions, add topics and add labels. |
| `pnpm github:assets` | Rebuild local generated files in Workspace, Web and the community profile from [the design system](../../design-system/README.md). Review all three diffs before publishing. |
| `pnpm github:contributors` | Preview the GitHub commit credits for all nine projects. `--apply` writes local files only. `--check` fails on drift and runs as part of `github:verify`. |
| `pnpm github:verify` | Compare repository homepages, published READMEs, docs and profile assets with local files. Check the badge, avatar, ordered pins, category names, welcome post and nine social previews. Verify canonical links and wordmarks on the main site, all nine project pages, both simulator modes, docs and lab, plus the old docs path and www redirect. A nonzero exit means missing data, drift or access failure. |
| `node tools/github/roadmap.mjs` | Check the curated issue set. Entries with published numbers are matched by exact URL. Use `--apply` only for reviewed new entries, record each returned number before another run. |

The public email is only compared with the configured address. No command changes public email, DNS, a personal profile, project visibility, existing differing labels, nonempty descriptions or unrelated topics. All changes to existing values need review. The live checks target github.com and verify the numeric organization identity. Read the full console result after an interrupted run and reconcile any writes before retrying.

## Help wanted

Keep the [roadmap configuration](roadmap.config.json) aligned with the [public project](https://github.com/orgs/tasc-run/projects/1). A repository can have several tasks. Give each a distinct key, title and issue number within that repository. Check open and closed issues before adding a new entry. Run the exact instructions from a clean clone and include the expected result, the scope of the change and a link to [Developer support](https://github.com/orgs/tasc-run/discussions/categories/developer-support).

Run `node tools/github/roadmap.mjs` to preview. The tool checks all targets before writing. Run `--apply` only for reviewed new entries, then save the actual numbers from GitHub immediately and rerun the preview. It must report every item as unchanged. Published entries use their canonical URLs. The tool leaves existing issues, labels and project fields alone.

Add the issue URL to the project, record the subsystem and set the hardware target to **Host only** for host exercises. Check the [Contributors page](https://tasc.run/contributors/#start), organization profile and Specs roadmap when tasks change. Use `help wanted` to invite contributions. Reserve `good first issue` for tasks with a confirmed helper under the [governance rules](https://github.com/tasc-run/.github/blob/main/GOVERNANCE.md#review-and-accountability).

## Contributor credits

Before a release, run `pnpm github:contributors` from Workspace with all sibling repositories checked out. The command reads every page of the public contributor lists on GitHub, keeps user handles in alphabetical order and skips bots and anonymous records. GitHub may take time to attribute a new commit. Recheck a missing handle before updating.

Review the proposed names, then run `pnpm github:contributors --apply`. Review the marked blocks in each changed `CONTRIBUTORS.md` and the Web snapshot in `src/data/contributors.json`. Submit changes in the affected repositories. The Astro build reads the snapshot offline. No user lookup runs in a visitor’s browser.

Keep acknowledgements for [testing, design and review](https://github.com/tasc-run/.github/blob/main/CONTRIBUTING.md#recognition) outside the `tasc:credits` markers. The refresh preserves these sections. Publish a name only with the contributor’s permission.

## Main branch policy

The [push allowlist](main.config.json) currently contains only `frnwtr`. No team or app has a push exception. These protections apply to administrators and disable deletion and force pushes. Other contributors can propose changes by pull request. Only an authorized maintainer can update `main`. Independent review remains a project policy. GitHub does not require the sole owner to approve their own work.

The separate `github:main` command checks the owner, repository identities, branch rules and inherited rulesets before writing. It refuses to modify a different policy. For changes to the allowlist, review the configuration and the guard in `main.mjs` together and review the existing settings in each repository under Settings → Branches. Re-run the check after changes.

## Browser verification

The organization configuration records desired pins, categories, project fields and workflow order. Check those in the authenticated interface. The public verifier checks published image pixels and pins. Inspect the project fields and rendered layout in the browser.

- [Organization profile](https://github.com/organizations/tasc-run/settings/profile) → Upload new picture → `design-system/avatar-512.png`.
- [Public overview](https://github.com/tasc-run) → View as Public → Customize pins. Select the six names in configuration order and drag to reorder if needed.
- Repository → Settings → General → Social preview → Edit → Upload an image. Use `design-system/previews/<repository>.png`, with `community.png` for .github.
- [Community Discussions](https://github.com/tasc-run/.github/discussions) → edit Categories. Use Announcements for updates, Q&A for Developer support and open-ended discussion for the other topics. Select .github under [organization Discussions](https://github.com/organizations/tasc-run/settings/discussions).
- [Roadmap](https://github.com/orgs/tasc-run/projects/1) → Settings → Fields. Status is a single select. Show the built-in Milestone field in the table. Use Add item and each canonical issue URL. Never import all open issues blindly.
- Inspect [the public profile](https://github.com/tasc-run) signed out, on desktop and a narrow screen, in both color schemes. Check the actual avatar, image responses, pin order, repository links, website, project access and status claims. Record the results in [the bootstrap report](../../BOOTSTRAP_REPORT.md).
