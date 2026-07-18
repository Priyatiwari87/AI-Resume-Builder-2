export interface PersonalInfo {
  name?: string;
  email?: string;
  phone?: string;
  title?: string;
  jobTitle?: string;
  location?: string;
  address?: string;
  photo?: string;
  linkedin?: string;
  github?: string;
  [key: string]: any;
}

export interface Education {
  id?: string;
  school?: string;
  degree?: string;
  fieldOfStudy?: string;
  branch?: string;
  college?: string;
  field?: string;
  startDate?: string;
  endDate?: string;
  startYear?: string;
  endYear?: string;
  cgpa?: string | number;
  [key: string]: any;
}

export interface Experience {
  id?: string;
  company?: string;
  position?: string;
  role?: string;
  duration?: string;
  responsibilities?: string[];
  startDate?: string;
  endDate?: string;
  description?: string;
  [key: string]: any;
}

export interface Skill {
  id?: string;
  name?: string;
  title?: string;
  level?: string;
  [key: string]: any;
}

export interface Project {
  id?: string;
  title?: string;
  name?: string;
  description?: string;
  technologies?: string[];
  github?: string;
  demo?: string;
  link?: string;
  [key: string]: any;
}

export interface Certification {
  id?: string;
  name?: string;
  issuer?: string;
  organization?: string;
  date?: string;
  [key: string]: any;
}

export interface ResumeData {
  personalInfo?: PersonalInfo;
  personal?: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: Array<string | Skill>;
  projects: Project[];
  certifications: Certification[];
  summary?: string;
  [key: string]: any;
}