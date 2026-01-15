import { Server } from '../types/server';

let currentServer: Server | null = null;

export function createServer(name: string, description: string): Server {
    const newServer: Server = {
        name,
        description,
        tools: [],
        connections: []
    };
    currentServer = newServer;
    return newServer;
}

export function updateServer(updatedServer: Server): void {
    if (currentServer) {
        currentServer = { ...currentServer, ...updatedServer };
    }
}

export function getCurrentServer(): Server | null {
    return currentServer;
}

export function addToolToServer(tool: any): void {
    if (currentServer) {
        currentServer.tools.push(tool);
    }
}

export function removeToolFromServer(toolId: string): void {
    if (currentServer) {
        currentServer.tools = currentServer.tools.filter(tool => tool.id !== toolId);
    }
}