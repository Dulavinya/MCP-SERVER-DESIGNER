import { Tool } from '../types/tool';

export class PropertiesPanel {
    private tool: Tool | null = null;

    constructor(private container: HTMLElement) {
        this.render();
    }

    public setTool(tool: Tool) {
        this.tool = tool;
        this.render();
    }

    private render() {
        if (!this.tool) {
            this.container.innerHTML = '<p>Select a tool to configure its properties.</p>';
            return;
        }

        this.container.innerHTML = `
            <div>
                <h3>Properties for ${this.tool.name}</h3>
                <label for="description">Description:</label>
                <input type="text" id="description" value="${this.tool.description || ''}" />
                
                <h4>Inputs</h4>
                <ul id="inputs-list">
                    ${this.tool.inputs.map(input => `<li>${input}</li>`).join('')}
                </ul>
                <button id="add-input">Add Input</button>

                <h4>Outputs</h4>
                <ul id="outputs-list">
                    ${this.tool.outputs.map(output => `<li>${output}</li>`).join('')}
                </ul>
                <button id="add-output">Add Output</button>

                <button id="save-properties">Save</button>
            </div>
        `;

        this.setupEventListeners();
    }

    private setupEventListeners() {
        const addInputButton = this.container.querySelector('#add-input');
        const addOutputButton = this.container.querySelector('#add-output');
        const saveButton = this.container.querySelector('#save-properties');

        if (addInputButton) {
            addInputButton.addEventListener('click', () => {
                const inputName = prompt('Enter input name:');
                if (inputName) {
                    this.tool?.inputs.push(inputName);
                    this.render();
                }
            });
        }

        if (addOutputButton) {
            addOutputButton.addEventListener('click', () => {
                const outputName = prompt('Enter output name:');
                if (outputName) {
                    this.tool?.outputs.push(outputName);
                    this.render();
                }
            });
        }

        if (saveButton) {
            saveButton.addEventListener('click', () => {
                // Logic to save properties
                console.log('Properties saved:', this.tool);
            });
        }
    }
}