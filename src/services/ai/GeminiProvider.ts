import { BaseAiProvider } from "./BaseAiProvider";

export class GeminiProvider extends BaseAiProvider {
  async generateSummary(input: { role: string; experience: string; skills: string[] }) {
    // Replace with Gemini API call
    return `Gemini-generated summary for ${input.role}`;
  }

  async suggestSkills(jobTitle: string) {
    return ["Problem Solving", "Critical Thinking"];
  }

  async enhanceProject(description: string) {
    return `Gemini-enhanced project: ${description}`;
  }
}
