import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  address: string;
  title: string;
  jobTitle: string;
  photo: string;
  linkedin: string;
  github: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  personalInfo: PersonalInfo;
  summary: string;
  education: Array<{
    id: string;
    school: string;
    degree: string;
    field: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  }>;
  experience: Array<{
    id: string;
    company: string;
    position: string;
    location: string;
    startDate: string;
    endDate: string;
    current: boolean;
    description: string;
  }>;
  skills: string[];
  languages: string[];
  projects: Array<{
    id: string;
    name: string;
    description: string;
    link: string;
  }>;
  certifications: Array<{
    id: string;
    name: string;
    issuer: string;
    date: string;
  }>;
}

interface ResumeStore {
  selectedTemplate: string;
  setSelectedTemplate: (templateId: string) => void;
  data: ResumeData;
  resumeData: ResumeData;
  updatePersonalInfo: (info: Partial<ResumeData['personal']>) => void;
  updateSummary: (summary: string) => void;
  updateEducation: (edu: ResumeData['education']) => void;
  updateExperience: (exp: ResumeData['experience']) => void;
  updateSkills: (skills: string[]) => void;
  setResumeData: (data: Partial<ResumeData>) => void;
  setData: (data: Partial<ResumeData>) => void;
}

const createEmptyPersonal = (): PersonalInfo => ({
  name: '',
  email: '',
  phone: '',
  location: '',
  address: '',
  title: '',
  jobTitle: '',
  photo: '',
  linkedin: '',
  github: '',
});

const initialData: ResumeData = {
  personal: createEmptyPersonal(),
  personalInfo: createEmptyPersonal(),
  summary: '',
  education: [],
  experience: [],
  skills: [],
  languages: [],
  projects: [],
  certifications: [],
};

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      selectedTemplate: 'modern',
      setSelectedTemplate: (templateId) => set({ selectedTemplate: templateId }),
      data: initialData,
      resumeData: initialData,

      updatePersonalInfo: (info) =>
        set((state) => {
          const personal = { ...state.data.personal, ...info };
          const personalInfo = { ...state.data.personalInfo, ...info };
          const merged = { ...state.data, personal, personalInfo };
          return { data: merged, resumeData: merged };
        }),

      updateSummary: (summary) =>
        set((state) => {
          const merged = { ...state.data, summary };
          return { data: merged, resumeData: merged };
        }),

      updateEducation: (education) =>
        set((state) => {
          const merged = { ...state.data, education };
          return { data: merged, resumeData: merged };
        }),

      updateExperience: (experience) =>
        set((state) => {
          const merged = { ...state.data, experience };
          return { data: merged, resumeData: merged };
        }),

      updateSkills: (skills) =>
        set((state) => {
          const merged = { ...state.data, skills };
          return { data: merged, resumeData: merged };
        }),

      setResumeData: (newData) =>
        set((state) => {
          const merged = {
            ...state.data,
            ...newData,
            personal: {
              ...state.data.personal,
              ...(newData.personal ?? {}),
              ...(newData.personalInfo ?? {}),
            },
            personalInfo: {
              ...state.data.personalInfo,
              ...(newData.personalInfo ?? {}),
              ...(newData.personal ?? {}),
            },
          };
          return { data: merged, resumeData: merged };
        }),

      setData: (newData) =>
        set((state) => {
          const merged = {
            ...state.data,
            ...newData,
            personal: {
              ...state.data.personal,
              ...(newData.personal ?? {}),
              ...(newData.personalInfo ?? {}),
            },
            personalInfo: {
              ...state.data.personalInfo,
              ...(newData.personalInfo ?? {}),
              ...(newData.personal ?? {}),
            },
          };
          return { data: merged, resumeData: merged };
        }),
    }),
    {
      name: 'resume-storage',
    }
  )
);