import React from 'react';
// ✅ 1. Import path fix kiya
import { useResumeStore } from '../../store/resumeStore';

export default function EducationForm() {
  const store = useResumeStore() as any;
  const resumeData = store?.data || store?.resumeData || {};
  
  // Custom functions fallback triggers
  const setResumeData = store?.setResumeData || store?.updateResumeData;
  const updateEducation = store?.updateEducation;
  
  const education = resumeData?.education || [];

  // Helper trigger function to update store correctly
  const saveEducation = (updatedList: any[]) => {
    if (updateEducation) {
      updateEducation(updatedList);
    } else if (setResumeData) {
      setResumeData({
        ...resumeData,
        education: updatedList
      });
    }
  };

  const handleAdd = () => {
    saveEducation([
      ...education,
      {
        id: crypto.randomUUID(),
        college: '',       // ✅ Professional template keys ke saath sync kiya
        degree: '',
        branch: '',        // field ki jagah branch
        startYear: '',     // startDate ki jagah startYear
        endYear: '',       // endDate ki jagah endYear
        cgpa: ''           // GPA field add kiya
      }
    ]);
  };

  const handleChange = (id: string, field: string, value: any) => {
    const updated = education.map((edu: any) =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );
    saveEducation(updated);
  };

  const handleRemove = (id: string) => {
    saveEducation(education.filter((edu: any) => edu.id !== id));
  };

  return (
    <div className="space-y-4 p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Education</h3>
      
      {education.map((edu: any, index: number) => (
        <div key={edu.id || index} className="p-4 border border-gray-200 dark:border-slate-700 rounded-lg space-y-3 relative pt-6">
          <button 
            type="button" 
            onClick={() => handleRemove(edu.id)}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Remove
          </button>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">School / College / University</label>
              <input 
                type="text" 
                placeholder="e.g. IIT Delhi" 
                value={edu.college || edu.school || ''} 
                onChange={(e) => handleChange(edu.id, 'college', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Degree</label>
              <input 
                type="text" 
                placeholder="e.g. B.Tech" 
                value={edu.degree || ''} 
                onChange={(e) => handleChange(edu.id, 'degree', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Branch / Field of Study</label>
              <input 
                type="text" 
                placeholder="e.g. Computer Science" 
                value={edu.branch || edu.field || ''} 
                onChange={(e) => handleChange(edu.id, 'branch', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">CGPA / Percentage</label>
              <input 
                type="text" 
                placeholder="e.g. 8.5 CGPA ya 85%" 
                value={edu.cgpa || ''} 
                onChange={(e) => handleChange(edu.id, 'cgpa', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Start Year</label>
              <input 
                type="text" 
                placeholder="e.g. 2022" 
                value={edu.startYear || edu.startDate || ''} 
                onChange={(e) => handleChange(edu.id, 'startYear', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">End Year (or Expected)</label>
              <input 
                type="text" 
                placeholder="e.g. 2026" 
                value={edu.endYear || edu.endDate || ''} 
                onChange={(e) => handleChange(edu.id, 'endYear', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>
          </div>
        </div>
      ))}
      
      <button 
        type="button" 
        onClick={handleAdd}
        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm"
      >
        + Add Education
      </button>
    </div>
  );
}