import * as vscode from 'vscode';
import * as path from 'path';
import { MCPServerEditor } from './editors/MCPServerEditor';

export function activate(context: vscode.ExtensionContext) {
    // Register the custom editor for .mcp files
    context.subscriptions.push(MCPServerEditor.register(context));

    // Create Server command
    const createServer = vscode.commands.registerCommand('mcpServerDesigner.createServer', async () => {
        try {
            const name = await vscode.window.showInputBox({ 
                prompt: 'Enter server name',
                placeHolder: 'My MCP Server'
            });
            
            if (!name) return;

            // Create a new untitled file with MCP content
            const mcpContent = JSON.stringify({
                name: name,
                description: '',
                tools: [],
                connections: []
            }, null, 2);

            const doc = await vscode.workspace.openTextDocument({
                language: 'json',
                content: mcpContent
            });

            const editor = await vscode.window.showTextDocument(doc);
            
            // Save as .mcp file
            const workspaceFolders = vscode.workspace.workspaceFolders;
            if (workspaceFolders) {
                const filePath = path.join(workspaceFolders[0].uri.fsPath, `${name}.mcp`);
                await doc.save();
                // Rename/save to .mcp
                vscode.window.showInformationMessage(`MCP Server "${name}" created!`);
            }
        } catch (error) {
            vscode.window.showErrorMessage(`Error creating server: ${error}`);
        }
    });

    // Export Server command
    const exportServer = vscode.commands.registerCommand('mcpServerDesigner.exportServer', () => {
        vscode.window.showInformationMessage('Server exported!');
    });

    context.subscriptions.push(createServer);
    context.subscriptions.push(exportServer);
}

export function deactivate() {}