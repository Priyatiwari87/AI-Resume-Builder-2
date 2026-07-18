import { create } from "zustand";
import { AiService } from "../services/ai/AiService";

interface AiState {
  provider: "openai" | "claude" | "gemini";
  loading: boolean;
  summary: string;
  suggestions: string[];
  projectDescription: string;

  setProvider: (provider: "openai" | "claude" | "gemini") => void;
  generateSummary: (input: { role: string; experience: string; skills: string[] }) => Promise<void>;
  suggestSkills: (jobTitle: string) => Promise<void>;
  enhanceProject: (description: string) => Promise<void>;
}

export const useAiStore = create<AiState>((set) => ({
  provider: "openai",
  loading: false,
  summary: "",
  suggestions: [],
  projectDescription: "",

  setProvider: (provider) => {
    AiService.init(provider);
    set({ provider });
  },

  generateSummary: async (input) => {
    set({ loading: true });
    try {
      const provider = AiService.getProvider();
      if (!provider) throw new Error("AI provider not initialized");
      const result = await provider.generateSummary(input);
      set({ summary: result });
    } catch (err) {
      console.error("AI Summary Error:", err);
    } finally {
      set({ loading: false });
    }
  },

  suggestSkills: async (jobTitle) => {
    set({ loading: true });
    try {
      const provider = AiService.getProvider();
      if (!provider) throw new Error("AI provider not initialized");
      const result = await provider.suggestSkills(jobTitle);
      set({ suggestions: result });
    } catch (err) {
      console.error("AI Skill Suggestion Error:", err);
    } finally {
      set({ loading: false });
    }
  },

  enhanceProject: async (description) => {
    set({ loading: true });
    try {
      const provider = AiService.getProvider();
      if (!provider) throw new Error("AI provider not initialized");
      const result = await provider.enhanceProject(description);
      set({ projectDescription: result });
    } catch (err) {
      console.error("AI Project Enhancement Error:", err);
    } finally {
      set({ loading: false });
    }
  },
}));
