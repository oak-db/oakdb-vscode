// The extension of the engine's language: it runs the language server, `lsp`, which says what each
// stretch of a file is, for the editor to color it.

const path = require("path");
const vscode = require("vscode");
const { LanguageClient } = require("vscode-languageclient/node");

let client;

function activate(context) {
  const configured = vscode.workspace.getConfiguration("oakdb").get("server.path");
  // The package bundles the server in `server/`.
  const command = configured || path.join(context.extensionPath, "server", "lsp");
  client = new LanguageClient(
    "oakdb",
    "oakdb",
    { command },
    { documentSelector: [{ language: "oakdb" }] },
  );
  return client.start();
}

function deactivate() {
  return client?.stop();
}

module.exports = { activate, deactivate };
