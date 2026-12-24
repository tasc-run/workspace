# Local development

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

## Check the local state

```sh
pnpm --dir ../web install --frozen-lockfile
pnpm test
pnpm check
```

- **test** checks the GitHub configuration, PNG dimensions, preview uniqueness
  and checkout plan. Community templates and relative document links are checked
  when the sibling `.github` checkout is present.
- **check** verifies Web’s generated component CSS against Core, builds the
  static Astro pages and runs the Node test suites in Core, Specs, Registry, Link, Gateway
  and Web. It runs Core against the specification vectors and each catalog
  manifest, checks the generated catalog and compares the complete offline
  Link → Gateway → Link preview against fixtures in both repositories.

Use `pnpm ui:sync` to regenerate Web’s CSS tokens and SVG arrow paths from the Core
[controls](https://github.com/tasc-run/core/tree/main/src/ui) and theme palette.
Review the generated change in Web. This keeps Web buildable on its own.

Both checks run locally. Neither checks deployment, tests on hardware or
changes GitHub settings. See [GitHub administration](../tools/github/README.md)
for the separate organization commands.
