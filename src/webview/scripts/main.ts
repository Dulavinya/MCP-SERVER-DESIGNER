import { ToolsPanel } from './components/ToolsPanel';
import { CanvasEditor } from './components/CanvasEditor';
import { PropertiesPanel } from './components/PropertiesPanel';
import { ActionBar } from './components/ActionBar';
import * as serverServiceModule from './services/serverService';
import * as validationServiceModule from './services/validationService';
import * as deploymentServiceModule from './services/deploymentService';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize container elements
    const toolsPanelContainer = document.getElementById('tools-panel');
    const canvasContainer = document.getElementById('canvas-container');
    const propertiesPanelContainer = document.getElementById('properties-panel');
    const actionBarContainer = document.getElementById('action-bar');

    if (!toolsPanelContainer || !canvasContainer || !propertiesPanelContainer || !actionBarContainer) {
        console.error('Required DOM containers not found');
        return;
    }

    // Create components
    const toolsPanel = new ToolsPanel(toolsPanelContainer);
    const canvasEditor = new CanvasEditor(canvasContainer, {
        onToolAdd: (tool) => console.log('Tool added:', tool),
        onToolRemove: (toolId) => console.log('Tool removed:', toolId),
        onFlowCreate: (flow) => console.log('Flow created:', flow),
        onFlowRemove: (flowId) => console.log('Flow removed:', flowId)
    });
    const propertiesPanel = new PropertiesPanel(propertiesPanelContainer);
    const actionBar = new ActionBar(actionBarContainer, {
        onSave: () => console.log('Save clicked'),
        onDeploy: () => console.log('Deploy clicked'),
        onTest: () => console.log('Test clicked')
    });

    // Set up communication with the extension
    window.addEventListener('message', (event) => {
        const message = event.data;

        switch (message.command) {
            case 'save':
                serverServiceModule.updateServer(message.data);
                break;
            case 'deploy':
                deploymentServiceModule.deployServer(message.data);
                break;
            case 'validate':
                validationServiceModule.validateConfiguration(message.data);
                break;
            default:
                console.error('Unknown command:', message.command);
        }
    });
});