import { Tool } from '../types/tool';

export class ToolsPanel {
    private tools: Tool[] = [];
    private toolsContainer: HTMLElement;

    constructor(toolsContainer: HTMLElement) {
        this.toolsContainer = toolsContainer;
        this.render();
    }

    private render() {
        this.toolsContainer.innerHTML = '';
        this.tools.forEach((tool, index) => {
            const toolElement = document.createElement('div');
            toolElement.className = 'tool-item';
            toolElement.innerHTML = `
                <h3>${tool.name}</h3>
                <p>${tool.description}</p>
                <button onclick="removeTool(${index})">Remove</button>
            `;
            this.toolsContainer.appendChild(toolElement);
        });
    }

    public addTool(tool: Tool) {
        this.tools.push(tool);
        this.render();
    }

    public removeTool(index: number) {
        this.tools.splice(index, 1);
        this.render();
    }

    public getTools(): Tool[] {
        return this.tools;
    }
}