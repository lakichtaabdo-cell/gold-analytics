// Minimal mock of the `vscode` module for local test harness
module.exports = {
  commands: {
    registerCommand: (command, callback) => ({ command, callback })
  },
  window: {
    createWebviewPanel: () => ({ webview: { html: '' } }),
    showInformationMessage: (msg) => { console.log('vscode.info:', msg); },
    showErrorMessage: (msg) => { console.error('vscode.error:', msg); }
  },
  workspace: {
    getConfiguration: () => ({ get: () => false })
  },
  ViewColumn: { One: 1 }
};
