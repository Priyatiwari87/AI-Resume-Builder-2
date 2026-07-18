import React from 'react';
// ✅ 1. Import path fix kiya
import { useResumeStore } from '../../store/resumeStore';

export default function PersonalInfoForm() {
  const store = useResumeStore() as any;
  const resumeData = store?.data || store?.resumeData || {};
  
  const updatePersonalInfo = store?.updatePersonalInfo;
  const setResumeData = store?.setResumeData || store?.updateResumeData;
  
  // ✅ Both formats fallback compatibility layer
  const personal = resumeData?.personal || resumeData?.personalInfo || {
    name: '',
    email: '',
    phone: '',
    address: '',
    location: '',
    title: '',
    linkedin: '',
    github: ''
  };

  const handleChange = (field: string, value: string) => {
    // Agar personal info badalti hai toh address aur location dono ko sync rakhein
    const updatedFields: Record<string, string> = { [field]: value };
    if (field === 'location') updatedFields.address = value;
    if (field === 'address') updatedFields.location = value;

    if (updatePersonalInfo) {
      updatePersonalInfo(updatedFields);
    } else if (setResumeData) {
      setResumeData({
        ...resumeData,
        personal: {
          ...personal,
          ...updatedFields
        },
        personalInfo: {
          ...personal,
          ...updatedFields
        }
      });
    }
  };

  return (
    <div className="space-y-4 p-4 bg-white dark:bg-slate-900 rounded-xl shadow-sm">
      <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Personal Information</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Full Name</label>
          <input
            type="text"
            placeholder="John Doe"
            value={personal.name || ''}
            onChange={(e) => handleChange('name', e.target.value)}
            className="w-full p-2.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Job Title</label>
          <input
            type="text"
            placeholder="Frontend Developer"
            value={personal.title || ''}
            onChange={(e) => handleChange('title', e.target.value)}
            className="w-full p-2.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Email Address</label>
          <input
            type="email"
            placeholder="johndoe@example.com"
            value={personal.email || ''}
            onChange={(e) => handleChange('email', e.target.value)}
            className="w-full p-2.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Phone Number</label>
          <input
            type="text"
            placeholder="+1 234 567 890"
            value={personal.phone || ''}
            onChange={(e) => handleChange('phone', e.target.value)}
            className="w-full p-2.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">Location / Address</label>
          <input
            type="text"
            placeholder="New York, USA"
            // ✅ Map target variables values to stay template updated
            value={personal.address || personal.location || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            className="w-full p-2.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* ✅ Added missing profile fields synced with templates layout */}
        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">LinkedIn URL</label>
          <input
            type="url"
            placeholder="https://linkedin.com/in/username"
            value={personal.linkedin || ''}
            onChange={(e) => handleChange('linkedin', e.target.value)}
            className="w-full p-2.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-600 dark:text-gray-400 mb-1">GitHub URL</label>
          <input
            type="url"
            placeholder="https://github.com/username"
            value={personal.github || ''}
            onChange={(e) => handleChange('github', e.target.value)}
            className="w-full p-2.5 text-sm border border-gray-200 dark:border-slate-700 rounded-lg dark:bg-slate-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>
    </div>
  );
}