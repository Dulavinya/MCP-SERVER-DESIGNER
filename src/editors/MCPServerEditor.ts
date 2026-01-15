import * as vscode from 'vscode';

export class MCPServerEditor implements vscode.CustomTextEditorProvider {
    private static readonly viewType = 'mcpServerEditor';

    public static register(context: vscode.ExtensionContext): vscode.Disposable {
        const provider = new MCPServerEditor(context);
        return vscode.window.registerCustomEditorProvider(MCPServerEditor.viewType, provider);
    }

    constructor(private readonly context: vscode.ExtensionContext) { }

    public async resolveCustomTextEditor(
        document: vscode.TextDocument,
        webviewPanel: vscode.WebviewPanel,
        _token: vscode.CancellationToken
    ): Promise<void> {
        webviewPanel.webview.options = {
            enableScripts: true,
            localResourceRoots: [
                vscode.Uri.joinPath(this.context.extensionUri, 'dist'),
            ]
        };

        webviewPanel.webview.html = this.getWebviewContent(webviewPanel.webview);

        webviewPanel.webview.onDidReceiveMessage((message) => {
            console.log('Message received:', message);
        });
    }

    private getWebviewContent(webview: vscode.Webview): string {
        const scriptUri = webview.asWebviewUri(
            vscode.Uri.joinPath(this.context.extensionUri, 'dist/webview/scripts/main.js')
        );
        const styleUri = webview.asWebviewUri(
            vscode.Uri.joinPath(this.context.extensionUri, 'dist/webview/styles/main.css')
        );

        const nonce = this.getNonce();

        return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>MCP Server Designer</title>
    <link rel="stylesheet" href="${styleUri}">
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
            margin: 0;
            padding: 0;
            background: var(--vscode-editor-background);
            color: var(--vscode-editor-foreground);
        }
        .container {
            display: flex;
            height: 100vh;
            gap: 10px;
            padding: 10px;
        }
        .panel {
            border: 1px solid var(--vscode-panel-border);
            border-radius: 4px;
            background: var(--vscode-editor-background);
            padding: 10px;
            overflow: auto;
        }
        #tools-panel { width: 200px; }
        #canvas-container { flex: 1; }
        #properties-panel { width: 250px; }
        #action-bar {
            border-top: 1px solid var(--vscode-panel-border);
            padding: 10px;
            display: flex;
            gap: 10px;
        }
        button {
            padding: 6px 12px;
            background: var(--vscode-button-background);
            color: var(--vscode-button-foreground);
            border: none;
            border-radius: 3px;
            cursor: pointer;
        }
        button:hover {
            background: var(--vscode-button-hoverBackground);
        }
        h2 {
            margin-top: 0;
            font-size: 14px;
            font-weight: 600;
        }
    </style>
</head>
<body>
    <div class="container">
        <div id="tools-panel" class="panel">
            <h2>Tools Panel</h2>
            <button id="add-tool-btn">+ Add Tool</button>
            <div id="tools-list"></div>
        </div>
        <div id="canvas-container" class="panel">
            <h2>Canvas Editor</h2>
            <div id="canvas"></div>
        </div>
        <div id="properties-panel" class="panel">
            <h2>Properties</h2>
            <div id="properties"></div>
        </div>
    </div>
    <div id="action-bar">
        <button id="save-btn"> Save</button>
        <button id="deploy-btn"> Deploy</button>
        <button id="test-btn"> Test</button>
    </div>

    <script src="${scriptUri}" nonce="${nonce}"></script>
</body>
</html>`;
    }

    private getNonce() {
        let text = '';
        const possible = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        for (let i = 0; i < 32; i++) {
            text += possible.charAt(Math.floor(Math.random() * possible.length));
        }
        return text;
    }
}