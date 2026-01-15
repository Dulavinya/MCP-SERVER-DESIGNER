export class ActionBar {
    private container: HTMLElement;
    private onSave: () => void;
    private onDeploy: () => void;
    private onTest: () => void;

    constructor(container: HTMLElement, callbacks: { onSave: () => void; onDeploy: () => void; onTest: () => void; }) {
        this.container = container;
        this.onSave = callbacks.onSave;
        this.onDeploy = callbacks.onDeploy;
        this.onTest = callbacks.onTest;
        this.render();
    }

    private render() {
        this.container.innerHTML = `
            <div class="action-bar">
                <button id="save-btn">Save</button>
                <button id="deploy-btn">Deploy</button>
                <button id="test-btn">Test</button>
            </div>
        `;

        this.setupEventListeners();
    }

    private setupEventListeners() {
        this.container.querySelector('#save-btn')?.addEventListener('click', () => this.onSave());
        this.container.querySelector('#deploy-btn')?.addEventListener('click', () => this.onDeploy());
        this.container.querySelector('#test-btn')?.addEventListener('click', () => this.onTest());
    }
}