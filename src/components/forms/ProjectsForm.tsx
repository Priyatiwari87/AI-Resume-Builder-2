import React from 'react';
// ✅ 1. Sahi store import path fix kiya
import { useResumeStore } from '../../store/resumeStore';

export default function ProjectsForm() {
  const store = useResumeStore() as any;
  const resumeData = store?.data || store?.resumeData || {};
  
  // Custom setter triggers dono formats ke liye backup
  const setResumeData = store?.setResumeData || store?.updateResumeData;
  const updateProjects = store?.updateProjects;
  
  const projects = resumeData?.projects || [];

  // Helper trigger function to update store correctly without wiping other sections
  const saveProjects = (updatedList: any[]) => {
    if (updateProjects) {
      updateProjects(updatedList);
    } else if (setResumeData) {
      setResumeData({
        ...resumeData, // ✅ Baaki saara data (personal, experience) safe rahega
        projects: updatedList
      });
    }
  };

  const handleAdd = () => {
    saveProjects([
      ...projects,
      // ✅ Template compatibility ke liye title aur name dono fields mapped rakhe hain
      { id: crypto.randomUUID(), title: '', name: '', description: '', link: '' }
    ]);
  };

  const handleChange = (id: string, field: string, value: string) => {
    const updated = projects.map((proj: any) => {
      if (proj.id === id) {
        const updatedProj = { ...proj, [field]: value };
        // Sync keeping title and name exact twins for template loops safety
        if (field === 'name') updatedProj.title = value;
        if (field === 'title') updatedProj.name = value;
        return updatedProj;
      }
      return proj;
    });
    saveProjects(updated);
  };

  const handleRemove = (id: string) => {
    saveProjects(projects.filter((proj: any) => proj.id !== id));
  };

  return (
    <div className="space-y-4 p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Projects</h3>
      
      {projects.map((proj: any, index: number) => (
        <div key={proj.id || index} className="p-4 border border-gray-200 dark:border-slate-700 rounded-lg space-y-3 relative pt-6">
          <button 
            type="button" 
            onClick={() => handleRemove(proj.id)}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Remove
          </button>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Project Title / Name</label>
              <input 
                type="text" 
                placeholder="e.g. E-Commerce Platform" 
                value={proj.title || proj.name || ''} 
                onChange={(e) => handleChange(proj.id, 'title', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>
            
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Project Link (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. https://github.com/... " 
                value={proj.link || ''} 
                onChange={(e) => handleChange(proj.id, 'link', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Description</label>
            <textarea 
              placeholder="Describe what you built, technologies used, etc..." 
              value={proj.description || ''} 
              onChange={(e) => handleChange(proj.id, 'description', e.target.value)}
              className="w-full p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              rows={3}
            />
          </div>
        </div>
      ))}
      
      <button 
        type="button" 
        onClick={handleAdd}
        className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors text-sm"
      >
        + Add Project
      </button>
    </div>
  );
}