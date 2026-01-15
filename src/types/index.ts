export type Tool = {
    name: string;
    description: string;
    inputs: string[];
    outputs: string[];
};

export type Flow = {
    source: string;
    target: string;
};

export type Server = {
    name: string;
    description: string;
    tools: Tool[];
    flows: Flow[];
};