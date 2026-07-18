import React from 'react';
import { useResumeStore } from '../../store/useResumeStore';

export default function ProfilePhotoUpload() {
  const store = useResumeStore() as any;
  const resumeData = store?.resumeData || store?.data || {};
  const updatePersonalInfo = store?.updatePersonalInfo;
  const personal = resumeData?.personal || resumeData?.personalInfo || { photo: '' };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !updatePersonalInfo) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updatePersonalInfo({ photo: reader.result });
      }
    };
    reader.onerror = () => {
      console.error('Unable to read selected photo');
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    if (updatePersonalInfo) {
      updatePersonalInfo({ photo: '' });
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6 p-4 bg-gray-50 dark:bg-slate-900 rounded-xl border border-gray-100 dark:border-slate-800">
      <div className="relative group">
        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full border-2 border-dashed border-gray-300 dark:border-slate-700 flex items-center justify-center overflow-hidden bg-white dark:bg-slate-950 shadow-sm transition-colors">
          {personal?.photo ? (
            <img src={personal.photo} alt="Profile" className="w-full h-full object-cover" />
          ) : (
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-2 w-full sm:w-auto">
        <label className="cursor-pointer bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm px-4 py-2.5 rounded-lg shadow-sm text-center transition-colors">
          Upload Photo
          <input type="file" accept="image/*" className="hidden" onChange={handlePhotoChange} />
        </label>
        {personal?.photo && (
          <button
            type="button"
            onClick={handleRemovePhoto}
            className="text-sm font-medium text-red-600 dark:text-red-400 hover:underline text-center"
          >
            Remove Photo
          </button>
        )}
      </div>
    </div>
  );
}