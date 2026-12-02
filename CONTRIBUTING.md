# Contributing

## Build and check

The extension needs OakDB's language server in its `server` folder. Build it from [oak-db/oakdb](https://github.com/oak-db/oakdb), with `cargo build --release` in its `lsp` folder, and copy `target/release/lsp` into `server`. Then package and install the extension:

```sh
npm ci
npm run package
code --install-extension oakdb.vsix
```

To try a server you're working on without packaging it again, set `oakdb.server.path` to its binary.

## Commits

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org), and so do pull request titles:

```
<type>(<scope>): <description>
```

The scope is optional.

| Type | For |
|---|---|
| `feat` | A new feature |
| `fix` | A bug fix |
| `perf` | A speedup |
| `refactor` | A change that neither adds a feature nor fixes a bug |
| `docs` | Documentation only |
| `test` | Tests only |
| `build` | The build or dependencies |
| `ci` | The CI workflows |
| `chore` | Anything else |
| `revert` | Undoing an earlier commit |

CI checks every commit message, and each pull request's title. To check them before each commit too, run:

```sh
git config core.hooksPath .githooks
```

A commit message needs only its subject line: the explanation goes in the pull request's description. Don't add `Co-Authored-By` trailers for AI tools.

## Pull requests

Open pull requests against `master`, and keep each one to a single change. The description explains it: what changes and why, how, what it may break, and how it was verified. The template asks for each.

Pull requests are squash-merged once CI passes. The branch becomes one commit on `master`, with the pull request's title as its subject and its description as its body, so the history has one commit per change, with its explanation. Before merging, check that message and remove the template's comments from it.

## Releases

The Release workflow runs by hand, given the version to release, such as `v1.2.0`. It builds the language server from the latest release of oak-db/oakdb, or from the tag it's given, packages the extension for each platform, and publishes it as a GitHub release tagged with that version, and on the Visual Studio Marketplace.
