export const BCRYPT_SALT_ROUND = 10;

export const BLOCKS = [
  {
    id: "6f9f3b7e-6c2b-4f4a-8e1a-2f6b8c9d1a01",
    type: "trigger",
    name: "Trigger",
    description: "The starting point of your workflow",
    iconName: "Zap",
    outputSchema: {
      type: "object",
      properties: {
        text: { type: "string", description: "The initial text provided" },
      },
    },
    settings: {
      initialValue: "",
    },
  },

  {
    id: "b2a1c3d4-e5f6-4a7b-9c8d-1e2f3a4b5c02",
    type: "agent",
    name: "AI Agent",
    description: "Process data using an LLM",
    iconName: "Cpu",
    inputSchema: {
      type: "object",
      properties: {
        prompt: { type: "string" },
        context: { type: "string" },
      },
    },
    outputSchema: {
      type: "object",
      properties: {
        response: { type: "string" },
      },
    },
    settings: {
      model: "gpt-4o",
      temperature: 0.7,
    },
  },

  {
    id: "c3d4e5f6-a7b8-4c9d-8e1f-2a3b4c5d6e03",
    type: "script",
    name: "Script",
    iconName: "Code2",
    description: "Run custom JS code",
    inputSchema: {
      type: "object",
      additionalProperties: true,
    },
    outputSchema: {
      type: "object",
      additionalProperties: true,
    },
    settings: {
      code: "// write your logic here\nreturn input;",
    },
  },
];
