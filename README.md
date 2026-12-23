<img align="right" width="76" height="76" alt="" src="design-system/identity/workspace.svg">

# Tasc / Workspace

Multi-repository environment, shared design system and GitHub maintenance tools for Tasc.

[Documentation](docs/index.md) · [Roadmap](https://github.com/orgs/tasc-run/projects/1) · [Discussions](https://github.com/tasc-run/.github/discussions) · [Contributing](https://github.com/tasc-run/.github/blob/main/CONTRIBUTING.md)

## Project status

**Early development — establishing the foundations.**

Use the local checks to exercise both cross-repository experiments. See the [bootstrap report](BOOTSTRAP_REPORT.md) for remote verification and outstanding work.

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

[Core](https://github.com/tasc-run/core) · [Specs](https://github.com/tasc-run/specs) · [Registry](https://github.com/tasc-run/registry) · [Link](https://github.com/tasc-run/link) · [Gateway](https://github.com/tasc-run/gateway) · [Web](https://github.com/tasc-run/web) · [Community](https://github.com/tasc-run/.github)

[Security reporting](https://github.com/tasc-run/.github/blob/main/SECURITY.md) · [Governance](https://github.com/tasc-run/.github/blob/main/GOVERNANCE.md) · [RFCs](https://github.com/tasc-run/specs/tree/main/rfcs)

## License

No license has been selected for this repository yet. No separate permission for data or artwork is implied. Third-party tools retain their own licenses.
