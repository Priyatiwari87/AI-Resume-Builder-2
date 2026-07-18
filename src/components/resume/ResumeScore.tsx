import { useResumeStore } from "../../store/resumeStore";
import { calculateResumeScore } from "../../utils/scoring";
import ProgressBar from "../ui/ProgressBar";

export default function ResumeScore() {
  const { data } = useResumeStore();
  const { score, suggestions, completion, missingSections } = calculateResumeScore(data);

  return (
    <div className="p-4 border rounded bg-white shadow-md dark:bg-slate-900 dark:border-slate-700">
      <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-gray-100">Resume Score: {score}/100</h3>
      <ProgressBar value={completion} />
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Completion: {completion}%</p>

      {missingSections.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold text-slate-900 dark:text-gray-100">Missing Sections:</h4>
          <ul className="list-disc ml-6 text-slate-700 dark:text-slate-300">
            {missingSections.map((section, i) => (
              <li key={i}>{section}</li>
            ))}
          </ul>
        </div>
      )}

      {suggestions.length > 0 && (
        <div className="mt-4">
          <h4 className="font-semibold text-slate-900 dark:text-gray-100">Improvement Suggestions:</h4>
          <ul className="list-disc ml-6 text-slate-700 dark:text-slate-300">
            {suggestions.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
