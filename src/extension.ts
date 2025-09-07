// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
import * as vscode from "vscode";
import { window, workspace, env, TextEditor, ExtensionContext } from "vscode";

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
export function activate(context: vscode.ExtensionContext) {
  console.log("Make Bookmarklet extension is active!");

  const disposable = vscode.commands.registerTextEditorCommand(
    "make-bookmarklet.convert",
    async (editor: TextEditor) => {
      if (!editor || editor.document.languageId !== "javascript") {
        window.showErrorMessage("Make Bookmarklet: Please run this command on a JavaScript file.");
        return;
      }

      const doc = editor.document;
      let text = doc.getText().trim();

      // Remove existing bookmarklet comment if present
      const existingJsComment = /^\/\/ ?javascript:.+/;
      window.showInformationMessage("will.");

      //   existingJsComment.
      if (existingJsComment.exec(text)) {
        window.showInformationMessage("did.");
        text = "ASDASD " + text;
        // text = text.split("\n").slice(1).join("\n");
      }

      // Transformations (single-line comments, tabs, spaces, newlines)
      text = text.replace(/^\s*\/\/.*$/gm, ""); // Remove single-line comments
      text = text.replace(/\t/g, " "); // Tabs to spaces
      text = text.replace(/[ ]{2,}/g, " "); // Multiple spaces to one
      text = text.replace(/^\s+/gm, ""); // Leading whitespace
      text = text.replace(/\s+$/gm, ""); // Trailing whitespace
      text = text.replace(/\n/g, ""); // Remove newlines

      // URL encode and prepend 'javascript:'
      const bookmarklet = "javascript:" + encodeURIComponent(text);

      // Insert as comment at top
      const comment = `// ${bookmarklet}`;
      await editor.edit((editBuilder) => {
        editBuilder.insert(new vscode.Position(0, 0), comment + "\n");
      });

      // Copy to clipboard if enabled
      const config = workspace.getConfiguration("makeBookmarklet");
      if (config.get("copyToClipboard", true)) {
        await env.clipboard.writeText(bookmarklet);
        window.showInformationMessage("Bookmarklet copied to clipboard!");
      } else {
        window.showInformationMessage("Bookmarklet inserted as comment.");
      }
    }
  );

  context.subscriptions.push(disposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}
