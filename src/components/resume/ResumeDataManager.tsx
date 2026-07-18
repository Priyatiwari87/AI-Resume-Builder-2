import { useResumeStore } from "../../store/resumeStore";

export default function ResumeDataManager() {
  const { data, setData } = useResumeStore();

  // Export JSON
  const handleExport = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "resume.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Import JSON
  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result as string);
        // Basic validation: must have personal + education keys
        if (parsed.personal && parsed.education) {
          setData(parsed);
        } else {
          alert("Invalid resume JSON format.");
        }
      } catch {
        alert("Error parsing JSON file.");
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-4 p-4 border rounded bg-white shadow-md dark:bg-slate-900 dark:border-slate-700">
      <h3 className="text-lg font-bold text-slate-900 dark:text-gray-100">Import / Export Resume</h3>
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleExport}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Export JSON
        </button>
        <label className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 bg-slate-100 text-slate-700 rounded-lg cursor-pointer border border-slate-200 hover:bg-slate-200 dark:bg-slate-800 dark:text-gray-100 dark:border-slate-700 dark:hover:bg-slate-700 transition-colors">
          Import JSON
          <input type="file" accept="application/json" onChange={handleImport} className="hidden" />
        </label>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-300">Manage your resume draft with import and export support.</p>
    </div>
  );
}
