import { useState } from "react";
import { useAiStore } from "../../store/aiStore";

export default function AiProjectEnhancer() {
  const { enhanceProject, projectDescription, loading } = useAiStore();
  const [rawDescription, setRawDescription] = useState("");

  const handleEnhance = () => {
    if (!rawDescription.trim()) return;
    enhanceProject(rawDescription);
  };

  return (
    <div className="space-y-4 p-4 border rounded bg-white shadow-md dark:bg-slate-900 dark:border-slate-700">
      <h3 className="text-lg font-bold text-slate-900 dark:text-gray-100">AI Project Description Enhancer</h3>
      <textarea
        value={rawDescription}
        onChange={(e) => setRawDescription(e.target.value)}
        placeholder="Paste your raw project description here..."
        className="w-full border p-3 rounded-lg h-24 bg-gray-50 text-slate-900 border-gray-300 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-slate-950 dark:text-gray-100 dark:border-slate-700 dark:placeholder-slate-600"
      />
      <button
        onClick={handleEnhance}
        className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors disabled:opacity-60"
        disabled={loading}
      >
        {loading ? "Enhancing..." : "Enhance Description"}
      </button>

      {projectDescription && (
        <div className="mt-4 p-4 border rounded-lg bg-gray-50 dark:bg-slate-950 dark:border-slate-700">
          <h4 className="font-semibold text-slate-900 dark:text-gray-100">Enhanced Description</h4>
          <p className="text-sm text-slate-700 dark:text-slate-300">{projectDescription}</p>
        </div>
      )}
    </div>
  );
}
