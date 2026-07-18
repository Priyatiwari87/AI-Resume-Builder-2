import { useAiStore } from "../../store/aiStore";

export default function AiProviderSwitcher() {
  const { provider, setProvider } = useAiStore();

  const providers: ("openai" | "claude" | "gemini")[] = ["openai", "claude", "gemini"];

  return (
    <div className="flex gap-2 items-center">
      <span className="font-semibold">AI Provider:</span>
      {providers.map((p) => (
        <button
          key={p}
          onClick={() => setProvider(p)}
          className={`px-3 py-1 rounded capitalize ${
            provider === p ? "bg-purple-600 text-white" : "bg-gray-200"
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  );
}
