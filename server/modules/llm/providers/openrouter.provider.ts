import { OpenRouter } from "@openrouter/sdk";

export interface GenerateOptions {
  model: string;
  prompt: string;
  systemPrompt?: string;
  temperature?: number;
  maxTokens?: number;
}

export class OpenRouterProvider {
  private client: OpenRouter;

  constructor(apiKey?: string) {
    const key = apiKey ?? process.env.OPENROUTER_API_KEY;

    if (!key) {
      throw new Error("OPENROUTER_API_KEY is required");
    }

    this.client = new OpenRouter({
      apiKey: key,
    });
  }

  async generate(options: GenerateOptions): Promise<string> {
    const {
      model,
      prompt,
      systemPrompt,
      temperature = 0.7,
      maxTokens = 1000,
    } = options;

    const messages = [];

    if (systemPrompt) {
      messages.push({
        role: "system" as const,
        content: systemPrompt,
      });
    }

    messages.push({
      role: "user" as const,
      content: prompt,
    });

    const response = await this.client.chat.send({
      chatGenerationParams: {
        model,
        messages,
        temperature,
        maxTokens,
      },
    });

    const content = response.choices?.[0]?.message?.content;

    if (typeof content === "string") {
      return content;
    }

    if (Array.isArray(content)) {
      return content.map((part) => ("text" in part ? part.text : "")).join("");
    }

    return "";
  }
}
