"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = __importStar(require("vscode"));
const vscode_1 = require("vscode");
// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
function activate(context) {
    console.log("Make Bookmarklet extension is active!");
    const disposable = vscode.commands.registerTextEditorCommand("make-bookmarklet.convert", async (editor) => {
        if (!editor || editor.document.languageId !== "javascript") {
            vscode_1.window.showErrorMessage("Make Bookmarklet: Please run this command on a JavaScript file.");
            return;
        }
        const doc = editor.document;
        let text = doc.getText().trim();
        // Remove existing bookmarklet comment if present
        const existingJsComment = /^\/\/ ?javascript:.+/;
        vscode_1.window.showInformationMessage("will.");
        //   existingJsComment.
        if (existingJsComment.exec(text)) {
            vscode_1.window.showInformationMessage("did.");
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
        const config = vscode_1.workspace.getConfiguration("makeBookmarklet");
        if (config.get("copyToClipboard", true)) {
            await vscode_1.env.clipboard.writeText(bookmarklet);
            vscode_1.window.showInformationMessage("Bookmarklet copied to clipboard!");
        }
        else {
            vscode_1.window.showInformationMessage("Bookmarklet inserted as comment.");
        }
    });
    context.subscriptions.push(disposable);
}
// This method is called when your extension is deactivated
function deactivate() { }
//# sourceMappingURL=extension.js.map