import { Tool } from '../types/tool';
import { Flow } from '../types/flow';

interface CanvasEditorCallbacks {
    onToolAdd: (tool: Tool) => void;
    onToolRemove: (toolId: string) => void;
    onFlowCreate: (flow: Flow) => void;
    onFlowRemove: (flowId: string) => void;
}

export class CanvasEditor {
    private container: HTMLElement;
    private tools: Tool[] = [];
    private flows: Flow[] = [];
    private callbacks: CanvasEditorCallbacks;

    constructor(container: HTMLElement, callbacks: CanvasEditorCallbacks) {
        this.container = container;
        this.callbacks = callbacks;
        this.render();
    }

    public setTools(tools: Tool[]) {
        this.tools = tools;
        this.render();
    }

    public setFlows(flows: Flow[]) {
        this.flows = flows;
        this.render();
    }

    private render() {
        this.container.innerHTML = `
            <div class="canvas-editor">
                <button id="add-tool-btn">Add Tool</button>
                <div class="tools-container" id="tools-container"></div>
                <div class="flows-container" id="flows-container"></div>
            </div>
        `;

        this.renderTools();
        this.renderFlows();
        this.setupEventListeners();
    }

    private renderTools() {
        const toolsContainer = this.container.querySelector('#tools-container');
        if (!toolsContainer) return;

        toolsContainer.innerHTML = this.tools.map(tool => `
            <div class="tool" data-tool-id="${tool.id}">
                <h3>${tool.name}</h3>
                <p>${tool.description || ''}</p>
                <button class="remove-tool-btn" data-tool-id="${tool.id}">Remove</button>
            </div>
        `).join('');
    }

    private renderFlows() {
        const flowsContainer = this.container.querySelector('#flows-container');
        if (!flowsContainer) return;

        flowsContainer.innerHTML = this.flows.map(flow => `
            <div class="flow" data-flow-id="${flow.id}">
                <span>${flow.source} → ${flow.target}</span>
                <button class="remove-flow-btn" data-flow-id="${flow.id}">Remove Flow</button>
            </div>
        `).join('');
    }

    private setupEventListeners() {
        this.container.querySelector('#add-tool-btn')?.addEventListener('click', () => {
            const newTool: Tool = {
                id: Date.now().toString(),
                name: 'New Tool',
                description: '',
                inputs: [],
                outputs: []
            };
            this.callbacks.onToolAdd(newTool);
        });

        this.container.querySelectorAll('.remove-tool-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const toolId = (e.target as HTMLElement).getAttribute('data-tool-id');
                if (toolId) {
                    this.callbacks.onToolRemove(toolId);
                }
            });
        });

        this.container.querySelectorAll('.remove-flow-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const flowId = (e.target as HTMLElement).getAttribute('data-flow-id');
                if (flowId) {
                    this.callbacks.onFlowRemove(flowId);
                }
            });
        });
    }
}