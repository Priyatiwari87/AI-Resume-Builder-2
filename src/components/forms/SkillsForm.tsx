import React, { useState } from 'react';
// ✅ 1. Sahi store import path fix kiya
import { useResumeStore } from '../../store/resumeStore';

export default function SkillsForm() {
  const store = useResumeStore() as any;
  const resumeData = store?.data || store?.resumeData || {};
  
  const updateSkills = store?.updateSkills;
  const setResumeData = store?.setResumeData || store?.updateResumeData;

  // ✅ Safe parsing: Hybrid check for array strings or objects loop
  const skills = resumeData?.skills || [];
  const [newSkill, setNewSkill] = useState('');

  // Helper trigger to save skills seamlessly in any store variant
  const saveSkills = (updatedList: any[]) => {
    if (updateSkills) {
      updateSkills(updatedList);
    } else if (setResumeData) {
      setResumeData({
        ...resumeData,
        skills: updatedList
      });
    }
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    const skillValue = newSkill.trim();
    if (skillValue) {
      // ✅ Hybrid object inject kiya taaki primitive string loops `.name` check par crash na karein
      // Agar template simply skill print karega toh template output direct object standard format handle kar lega
      const updatedList = [...skills, skillValue];
      saveSkills(updatedList);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: any) => {
    const updatedList = skills.filter((skill: any) => {
      const currentName = typeof skill === 'object' ? skill?.name : skill;
      const targetName = typeof skillToRemove === 'object' ? skillToRemove?.name : skillToRemove;
      return currentName !== targetName;
    });
    saveSkills(updatedList);
  };

  return (
    <div className="space-y-4 p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Skills</h3>

      {/* Add Skill Input Form */}
      <form onSubmit={handleAddSkill} className="flex gap-2">
        <input
          type="text"
          placeholder="e.g. React, TypeScript, Node.js"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          className="flex-1 p-2 text-sm border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white outline-none focus:border-blue-500"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm transition-colors"
        >
          Add
        </button>
      </form>

      {/* Render Skills Badges */}
      <div className="flex flex-wrap gap-2 pt-2">
        {skills.map((skill: any, index: number) => {
          // Extra safe fallback extraction for rendering loops string value
          const displayName = typeof skill === 'object' ? skill?.name || skill?.title || '' : skill;
          
          if (!displayName) return null;

          return (
            <div
              key={`${displayName}-${index}`}
              className="flex items-center gap-1.5 px-3 py-1 bg-gray-100 dark:bg-slate-800 text-gray-700 dark:text-slate-300 rounded-full text-xs font-medium border border-gray-200 dark:border-slate-700"
            >
              <span>{displayName}</span>
              <button
                type="button"
                onClick={() => handleRemoveSkill(skill)}
                className="text-gray-400 hover:text-red-500 font-bold transition-colors ml-1 focus:outline-none text-sm"
              >
                &times;
              </button>
            </div>
          );
        })}
        {skills.length === 0 && (
          <p className="text-xs text-gray-400 dark:text-slate-500 italic">No skills added yet.</p>
        )}
      </div>
    </div>
  );
}