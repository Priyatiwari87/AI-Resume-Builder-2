import { BaseAiProvider } from "./BaseAiProvider";

export class OpenAiProvider extends BaseAiProvider {
  async generateSummary(input: { role: string; experience: string; skills: string[] }): Promise<string> {
    // TODO: integrate with OpenAI SDK
    return Promise.resolve("Generated summary from OpenAI");
  }

  async suggestSkills(jobTitle: string): Promise<string[]> {
    return Promise.resolve(["React", "TypeScript"]);
  }

  async enhanceProject(description: string): Promise<string> {
    return Promise.resolve("Enhanced project description via OpenAI");
  }
}
