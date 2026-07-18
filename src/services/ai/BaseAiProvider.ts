export abstract class BaseAiProvider {
  abstract generateSummary(input: { role: string; experience: string; skills: string[] }): Promise<string>;
  abstract suggestSkills(jobTitle: string): Promise<string[]>;
  abstract enhanceProject(description: string): Promise<string>;
}
