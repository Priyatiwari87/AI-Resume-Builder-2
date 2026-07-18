import { BaseAiProvider } from "./BaseAiProvider";

export class ClaudeProvider extends BaseAiProvider {
  async generateSummary(input: { role: string; experience: string; skills: string[] }) {
    // Replace with Claude API call
    return `Claude-generated summary for ${input.role}`;
  }

  async suggestSkills(jobTitle: string) {
    return ["Leadership", "Communication"];
  }

  async enhanceProject(description: string) {
    return `Claude-enhanced project: ${description}`;
  }
}
