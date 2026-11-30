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

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org):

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

CI checks every commit message. To check them before each commit too, run:

```sh
git config core.hooksPath .githooks
```

Keep each commit message to its subject line, with no body: explanations belong in the pull request's description. Don't add `Co-Authored-By` trailers for AI tools.

## Pull requests

Open pull requests against `master`. Keep each one to a single change, and make sure CI passes.

## Releases

The Release workflow runs by hand, given the version to release, such as `v1.2.0`. It builds the language server from the latest release of oak-db/oakdb, or from the tag it's given, packages the extension for each platform, and publishes it as a GitHub release tagged with that version, and on the Visual Studio Marketplace.
