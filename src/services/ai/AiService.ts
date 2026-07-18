import { BaseAiProvider } from "./BaseAiProvider";
import { OpenAiProvider } from "./OpenAiProvider";
import { ClaudeProvider } from "./ClaudeProvider";
import { GeminiProvider } from "./GeminiProvider";

export class AiService {
  private static provider: BaseAiProvider | null = null;

  static init(provider: "openai" | "claude" | "gemini") {
    if (provider === "openai") this.provider = new OpenAiProvider();
    if (provider === "claude") this.provider = new ClaudeProvider();
    if (provider === "gemini") this.provider = new GeminiProvider();
  }

  static getProvider(): BaseAiProvider | null {
    return this.provider;
  }
}
