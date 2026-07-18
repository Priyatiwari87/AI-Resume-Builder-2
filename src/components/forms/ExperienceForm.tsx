import React from 'react';
// ✅ 1. Import path fix kiya
import { useResumeStore } from '../../store/resumeStore';

export default function ExperienceForm() {
  const store = useResumeStore() as any;
  const resumeData = store?.data || store?.resumeData || {};
  
  // Custom storage fallback functions
  const setResumeData = store?.setResumeData || store?.updateResumeData;
  const updateExperience = store?.updateExperience;
  
  const experience = resumeData?.experience || [];

  const saveExperience = (updatedList: any[]) => {
    if (updateExperience) {
      updateExperience(updatedList);
    } else if (setResumeData) {
      setResumeData({
        ...resumeData,
        experience: updatedList
      });
    }
  };

  const handleAdd = () => {
    saveExperience([
      ...experience,
      {
        id: crypto.randomUUID(),
        company: '',
        role: '',              // ✅ position ki jagah role (Template synced)
        duration: '',          // ✅ duration string string format me (Template synced)
        description: '',       // Form textarea fallback string
        responsibilities: []   // ✅ Bullet points list array (Template synced)
      }
    ]);
  };

  const handleChange = (id: string, field: string, value: any) => {
    const updated = experience.map((exp: any) => {
      if (exp.id === id) {
        const updatedExp = { ...exp, [field]: value };
        
        // 🔥 Agar user description badalta hai, toh enter key/new lines se points array split karo
        if (field === 'description') {
          updatedExp.responsibilities = value
            ? value.split('\n').filter((line: string) => line.trim() !== '')
            : [];
        }
        return updatedExp;
      }
      return exp;
    });
    saveExperience(updated);
  };

  const handleRemove = (id: string) => {
    saveExperience(experience.filter((exp: any) => exp.id !== id));
  };

  return (
    <div className="space-y-4 p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Work Experience</h3>
      
      {experience.map((exp: any, index: number) => (
        <div key={exp.id || index} className="p-4 border border-gray-200 dark:border-slate-700 rounded-lg space-y-3 relative pt-6">
          <button 
            type="button" 
            onClick={() => handleRemove(exp.id)}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Remove
          </button>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Company Name</label>
              <input 
                type="text" 
                placeholder="e.g. Google" 
                value={exp.company || ''} 
                onChange={(e) => handleChange(exp.id, 'company', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Role / Position</label>
              <input 
                type="text" 
                placeholder="e.g. Software Engineer" 
                value={exp.role || exp.position || ''} 
                onChange={(e) => handleChange(exp.id, 'role', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Duration (Dates)</label>
              <input 
                type="text" 
                placeholder="e.g. June 2024 - Present" 
                value={exp.duration || ''} 
                onChange={(e) => handleChange(exp.id, 'duration', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <div className="flex justify-between items-center">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Responsibilities</label>
              <span className="text-[10px] text-gray-400 font-normal">Press Enter for new bullet point</span>
            </div>
            <textarea 
              placeholder="e.g. Developed features using React.&#10;Managed deployment with Docker." 
              value={exp.description || ''} 
              onChange={(e) => handleChange(exp.id, 'description', e.target.value)}
              className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white font-sans"
              rows={4}
            />
          </div>
        </div>
      ))}
      
      <button 
        type="button" 
        onClick={handleAdd}
        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm"
      >
        + Add Experience
      </button>
    </div>
  );
}