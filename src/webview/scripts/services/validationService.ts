export function validateToolName(toolName: string): boolean {
    return toolName.trim().length > 0;
}

export function validateDescription(description: string): boolean {
    return description.trim().length > 0;
}

export function validateInputs(inputs: any[]): boolean {
    return inputs.length > 0;
}

export function validateOutputs(outputs: any[]): boolean {
    return outputs.length > 0;
}

export function validateConfiguration(config: any): boolean {
    return true; // Basic validation - expand as needed
}

export function validateMCPServerConfiguration(config: any): boolean {
    const { name, description, inputs, outputs } = config;
    return validateToolName(name) && 
           validateDescription(description) && 
           validateInputs(inputs) && 
           validateOutputs(outputs);
}