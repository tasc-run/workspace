# Workspace contributors

Workspace connects the Tasc repositories and maintains shared development tools, while [Core](https://github.com/tasc-run/core) defines device behavior.

<!-- tasc:credits -->

## Commit contributors

[@frnwtr](https://github.com/frnwtr)

[GitHub contributors](https://github.com/tasc-run/workspace/graphs/contributors) · [Request credit for testing, design or review](https://github.com/tasc-run/.github/blob/main/CONTRIBUTING.md#recognition)

<!-- /tasc:credits -->

## First contribution

Try the [checkout helper](tools/checkout.mjs) in a fresh Workspace clone with Node.js 22.23.4 or a newer even-numbered release. Run it from the repository root without flags.

```sh
node tools/checkout.mjs
node --test --test-name-pattern="checkout defaults" test/workspace.test.mjs
```

Expect one line per sibling repository. `Would clone` marks a missing path and `Skip existing` marks a path already on disk. Neither action writes files in this preview. A small documentation patch could add a worked example to the [development guide](docs/index.md) showing both outcomes with fictional paths. No GitHub credentials or firmware builds are needed.

## Share your work

[Search Workspace issues](https://github.com/tasc-run/workspace/issues) before opening one. Describe your proposed change or share a reproduction. Fork the repository, work on a branch and open a pull request linking the issue. Include the commands you ran and what you observed.

[Contribution guide](https://github.com/tasc-run/.github/blob/main/CONTRIBUTING.md) · [Report a vulnerability privately](https://github.com/tasc-run/.github/blob/main/SECURITY.md) · [All Tasc contributors](https://tasc.run/contributors/)
