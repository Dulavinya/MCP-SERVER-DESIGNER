import { Tool } from './tool';
import { Flow } from './flow';

export interface Server {
    name: string;
    description: string;
    tools: Tool[];
    connections: Flow[];
}