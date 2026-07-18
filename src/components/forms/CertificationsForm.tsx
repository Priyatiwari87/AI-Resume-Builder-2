import React from 'react';
// ✅ 1. Sahi store file ko import kiya
import { useResumeStore } from '../../store/resumeStore';

export default function CertificationsForm() {
  const store = useResumeStore() as any;
  const resumeData = store?.data || store?.resumeData || {};
  
  const certifications = resumeData?.certifications || [];
  // Custom setter triggers dono formats ke liye backup
  const setResumeData = store?.setResumeData || store?.updateResumeData;

  const handleAdd = () => {
    if (setResumeData) {
      setResumeData({
        ...resumeData, // ✅ 2. Baaki ka resume data safe rahega, overwrite nahi hoga
        certifications: [
          ...certifications,
          // ✅ 3. Issuer ki jagah organization aur date key rakhi hai jo template se match kare
          { id: crypto.randomUUID(), name: '', organization: '', date: '' }
        ]
      });
    }
  };

  const handleChange = (id: string, field: string, value: string) => {
    if (setResumeData) {
      const updated = certifications.map((cert: any) =>
        cert.id === id ? { ...cert, [field]: value } : cert
      );
      setResumeData({
        ...resumeData, // ✅ Baaki saara data preserve rakha
        certifications: updated
      });
    }
  };

  const handleRemove = (id: string) => {
    if (setResumeData) {
      setResumeData({
        ...resumeData,
        certifications: certifications.filter((cert: any) => cert.id !== id)
      });
    }
  };

  return (
    <div className="space-y-4 p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Certifications</h3>
      
      {certifications.map((cert: any, index: number) => (
        <div key={cert.id || index} className="p-4 border border-gray-200 dark:border-slate-700 rounded-lg space-y-3 relative">
          <button 
            type="button" 
            onClick={() => handleRemove(cert.id)}
            className="absolute top-2 right-2 text-red-500 hover:text-red-700 text-sm font-medium"
          >
            Remove
          </button>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Certification Name</label>
              <input 
                type="text" 
                placeholder="e.g. AWS Certified Solutions Architect" 
                value={cert.name || ''} 
                onChange={(e) => handleChange(cert.id, 'name', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Organization / Issuer</label>
              <input 
                type="text" 
                placeholder="e.g. Amazon Web Services" 
                // ✅ Template se sync karne ke liye 'organization' use kiya
                value={cert.organization || cert.issuer || ''} 
                onChange={(e) => handleChange(cert.id, 'organization', e.target.value)}
                className="p-2 border rounded dark:bg-slate-800 dark:border-slate-700 text-sm dark:text-white"
              />
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-xs font-medium text-gray-600 dark:text-gray-400">Date / Year</label>
              <input 
                type="text" 
                placeholder="e.g. 2026 ya Jan 2026" 
                value={cert.date || ''} 
                onChange={(e) => handleChange(cert.id, 'date', e.target.value)}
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
        + Add Certification
      </button>
    </div>
  );
}