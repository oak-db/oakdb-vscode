<p align="center">
  <img src="images/icon.png" alt="OakDB" width="140" />
</p>

<h1 align="center">OakDB for VS Code</h1>

<p align="center">
  <strong>The language of <a href="https://github.com/oak-db/oakdb">OakDB</a> in VS Code.</strong><br />
  Highlighting from OakDB's language server, for <code>.oak</code> files.
</p>

<p align="center">
  <a href="https://marketplace.visualstudio.com/items?itemName=oak-db.oakdb"><img src="https://img.shields.io/badge/VS%20Code%20Marketplace-OakDB-007acc?logo=visualstudiocode" alt="VS Code Marketplace" /></a>
  <a href="https://github.com/oak-db/oakdb-vscode/releases/latest"><img src="https://img.shields.io/github/v/release/oak-db/oakdb-vscode?label=release" alt="Latest release" /></a>
  <img src="https://img.shields.io/badge/status-experimental-orange" alt="Status: experimental" />
  <a href="#install"><img src="https://img.shields.io/badge/platforms-linux%20%7C%20macOS%20%7C%20windows-blue" alt="Platforms: Linux, macOS, Windows" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-green" alt="License: MIT" /></a>
</p>

<p align="center">
  <a href="#features">Features</a> |
  <a href="#install">Install</a> |
  <a href="#settings">Settings</a> |
  <a href="#build-from-source">Build from source</a>
</p>

---

The extension runs OakDB's language server, which colors each part of a `.oak` file. The language server ships with the extension, so there is nothing else to install.

> OakDB is at an early stage. The language, and the extension, may still change.

## Features

- Semantic highlighting from the language server: keywords, types, tables, columns and functions.

## Install

Install [OakDB from the Visual Studio Marketplace](https://marketplace.visualstudio.com/items?itemName=oak-db.oakdb), search for OakDB in VS Code's Extensions view, or run:

```sh
code --install-extension oak-db.oakdb
```

It runs on Linux (x64 and arm64), macOS on Apple Silicon, and Windows (x64). Each [release](https://github.com/oak-db/oakdb-vscode/releases/latest) also has a `.vsix` for each of them, to install offline.

## Settings

| Setting | Default | What it sets |
|---|---|---|
| `oakdb.server.path` | empty | The language server to run. Empty runs the one packaged with the extension. |

## Build from source

Build the language server from [oak-db/oakdb](https://github.com/oak-db/oakdb), with `cargo build --release` in its `lsp` folder, and copy `target/release/lsp` into this repository's `server` folder. Then package and install the extension:

```sh
npm ci
npm run package
code --install-extension oakdb.vsix
```

To try a server you're working on without packaging it again, set `oakdb.server.path` to its binary.
