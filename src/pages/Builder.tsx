import { useState, useRef, Component, ErrorInfo, ReactNode } from 'react'
import { ChevronDown, Eye, Edit3, User, Briefcase, GraduationCap, Wrench, FolderOpen, Award, Layout, Camera } from 'lucide-react'
import { useResumeStore } from '../store/resumeStore'
import { exportResumeToPDF } from '../services/pdf/pdfExport'

// Import form components
import PersonalInfoForm from "../components/forms/PersonalInfoForm";
import EducationForm from "../components/forms/EducationForm";
import ExperienceForm from "../components/forms/ExperienceForm";
import SkillsForm from "../components/forms/SkillsForm";
import ProfilePhotoUpload from "../components/forms/ProfilePhotoUpload";
import ProjectsForm from "../components/forms/ProjectsForm";
import CertificationsForm from "../components/forms/CertificationsForm";

// Import template components
import ResumeTemplateModern from '../components/resume/ResumeTemplateModern'
import ResumeTemplateProfessional from '../components/resume/ResumeTemplateProfessional'
import ResumeTemplateMinimal from '../components/resume/ResumeTemplateMinimal'
import ResumeTemplateClassic from '../components/resume/ResumeTemplateClassic'
import ResumeTemplateCreative from '../components/resume/ResumeTemplateCreative'
import ResumeTemplateATS from '../components/resume/ResumeTemplateATS'
import ResumeTemplateExecutive from '../components/resume/ResumeTemplateExecutive'


// ─── Types ───────────────────────────────────────────────────────────────────

type SectionId =
  | 'personal' | 'experience' | 'education'
  | 'skills' | 'projects' | 'certifications' | 'profilePhoto' | 'template'

interface Section {
  id: SectionId 
  label: string
  icon: React.ReactNode
  component: React.ReactNode
}

// ─── Error Boundary For Individual Templates ──────────────────────────────────
class TemplateErrorBoundary extends Component<{ children: ReactNode, templateName: string }, { hasError: boolean, error: Error | null }> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error(`Crash detected in ${this.props.templateName}:`, error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="p-6 border-2 border-dashed border-red-300 bg-red-50 rounded-xl text-center">
          <h3 className="text-red-700 font-bold text-lg mb-2">⚠️ {this.props.templateName} Template Crashed</h3>
          <p className="text-red-600 text-xs font-mono max-w-md mx-auto overflow-x-auto bg-white p-3 border rounded">
            {this.state.error?.toString()}
          </p>
          <p className="text-gray-500 text-xs mt-3">
            Baki templates par switch karne ke liye upar dusra template select karein.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

// ─── Template map ─────────────────────────────────────────────────────────────

const TEMPLATES = [
  { id: 'modern',        label: 'Modern',        emoji: '✨' },
  { id: 'professional', label: 'Professional',  emoji: '💼' },
  { id: 'minimal',      label: 'Minimal',       emoji: '📄' },
  { id: 'classic',      label: 'Classic',       emoji: '🎓' },
  { id: 'creative',     label: 'Creative',      emoji: '🎨' },
  { id: 'ats',          label: 'ATS-Friendly',  emoji: '🤖' },
  { id: 'executive',    label: 'Executive',     emoji: '👔' },
]

function TemplateSelector({ activeTemplate, onTemplateChange }: { activeTemplate: string, onTemplateChange: (id: string) => void }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-1">
      {TEMPLATES.map((t) => (
        <button
          key={t.id}
          type="button"
          onClick={() => onTemplateChange(t.id)}
          className={`flex flex-col items-center gap-1 p-3 rounded-lg border text-sm transition-all ${
            activeTemplate === t.id
              ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium shadow-sm'
              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-600'
          }`}
        >
          <span className="text-xl">{t.emoji}</span>
          <span className="text-xs text-center leading-tight">{t.label}</span>
        </button>
      ))}
    </div>
  )
}

// ─── Live preview (FIXED '.join' RUNTIME CRASHES FOR ALL TEMPLATES) ──────────

function LivePreview({ templateId }: { templateId: string }) {
  const store = useResumeStore() as any;
  const rawData = store?.resumeData || store?.data || {};

  const rawPersonal = rawData?.personalInfo || rawData?.personal || {};
  const rawSkills = rawData?.skills || [];
  const rawExperience = rawData?.experience || [];
  const rawEducation = rawData?.education || [];
  const rawLanguages = rawData?.languages || [];

  // 1. Safe Array Parser with custom proxy to guarantee '.join' never crashes even if undefined
  const createSafeArray = (arr: any[], mapperFn?: (item: any) => any) => {
    const baseline = Array.isArray(arr) ? arr : [];
    const mapped = mapperFn ? baseline.map(mapperFn) : baseline;
    
    // Custom fallback methods binding injection
    if (!mapped.join) mapped.join = (separator: string = ', ') => baseline.join ? baseline.join(separator) : '';
    return mapped;
  };

  // Convert objects/strings to standard structures safely
  const normalizedSkillsObjects = createSafeArray(rawSkills, (s: any) => {
    if (typeof s === 'string') return { name: s, id: s };
    if (typeof s === 'object' && s !== null) return { name: s.name || s.title || '', id: s.id || s.name };
    return { name: '', id: '' };
  }).filter((s: any) => s.name !== '');

  const primitiveSkillsStringArray = createSafeArray(normalizedSkillsObjects, (s: any) => s.name);
  const safeLanguages = createSafeArray(rawLanguages, (l: any) => typeof l === 'string' ? l : (l?.name || ''));

  const normalizedExperience = createSafeArray(rawExperience, (exp: any) => ({
    ...exp,
    role: exp.role || exp.position || '',
    position: exp.position || exp.role || '',
    company: exp.company || '',
    duration: exp.duration || (exp.startDate && exp.endDate ? `${exp.startDate} - ${exp.endDate}` : exp.startDate || ''),
    responsibilities: createSafeArray(Array.isArray(exp.responsibilities) ? exp.responsibilities : (exp.description ? [exp.description] : [])),
  }));

  const normalizedEducation = createSafeArray(rawEducation, (edu: any) => ({
    ...edu,
    college: edu.college || edu.school || '',
    school: edu.school || edu.college || '',
    degree: edu.degree || '',
    branch: edu.branch || edu.fieldOfStudy || edu.field || '',
    fieldOfStudy: edu.fieldOfStudy || edu.field || edu.branch || '',
    startYear: edu.startYear || edu.startDate || '',
    endYear: edu.endYear || edu.endDate || '',
  }));

  // 🔥 Hum dono data structures inject kar rahe hain taaki koi bhi template fail na ho
  const safeData: any = {
    ...rawData,
    personal: rawPersonal,
    personalInfo: rawPersonal,
    summary: rawData.summary || '',
    experience: normalizedExperience,
    education: normalizedEducation,
    // Mix strategy injection: Dono models provide karenge, template khud choice nikalega
    skills: templateId === 'professional' || templateId === 'minimal' ? primitiveSkillsStringArray : normalizedSkillsObjects,
    skillsStringArray: primitiveSkillsStringArray,
    languages: safeLanguages.length > 0 ? safeLanguages : primitiveSkillsStringArray, // Fallback if empty
    projects: createSafeArray(rawData?.projects || []),
    certifications: createSafeArray(rawData?.certifications || []),
  };

  // Safe patch fallback protocols for properties mapping on root object
  if (!safeData.skills.join) safeData.skills.join = (sep: string) => primitiveSkillsStringArray.join(sep);
  if (!safeData.languages.join) safeData.languages.join = (sep: string) => safeLanguages.join(sep);

  switch (templateId) {
    case 'modern':
      return (
        <TemplateErrorBoundary templateName="Modern" key="modern">
          <ResumeTemplateModern data={safeData} />
        </TemplateErrorBoundary>
      );
    case 'professional':
      return (
        <TemplateErrorBoundary templateName="Professional" key="professional">
          <ResumeTemplateProfessional data={safeData} />
        </TemplateErrorBoundary>
      );
    case 'minimal':
      return (
        <TemplateErrorBoundary templateName="Minimal" key="minimal">
          <ResumeTemplateMinimal data={safeData} />
        </TemplateErrorBoundary>
      );
    case 'classic':
      return (
        <TemplateErrorBoundary templateName="Classic" key="classic">
          <ResumeTemplateClassic data={safeData} />
        </TemplateErrorBoundary>
      );
    case 'creative':
      return (
        <TemplateErrorBoundary templateName="Creative" key="creative">
          <ResumeTemplateCreative data={safeData} />
        </TemplateErrorBoundary>
      );
    case 'ats':
      return (
        <TemplateErrorBoundary templateName="ATS-Friendly" key="ats">
          <ResumeTemplateATS data={safeData} />
        </TemplateErrorBoundary>
      );
    case 'executive':
      return (
        <TemplateErrorBoundary templateName="Executive" key="executive">
          <ResumeTemplateExecutive data={safeData} />
        </TemplateErrorBoundary>
      );
    default:
      return <ResumeTemplateModern data={safeData} />;
  }
}

// ─── Accordion item ───────────────────────────────────────────────────────────

function AccordionItem({
  section,
  isOpen,
  onToggle,
}: {
  section: Section
  isOpen: boolean
  onToggle: () => void
}) {
  const contentRef = useRef<HTMLDivElement>(null)

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm transition-all duration-200 hover:border-gray-300">
      <button
        type="button"
        onClick={onToggle}
        className={`w-full flex items-center justify-between px-4 py-3.5 text-left transition-colors ${
          isOpen ? 'bg-gradient-to-r from-blue-50 to-transparent' : 'hover:bg-gray-50'
        }`}
      >
        <div className="flex items-center gap-3">
          <span className={`${isOpen ? 'text-blue-600' : 'text-gray-400'}`}>
            {section.icon}
          </span>
          <span
            className={`font-semibold text-sm ${
              isOpen ? 'text-blue-700' : 'text-gray-700'
            }`}
          >
            {section.label}
          </span>
        </div>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-blue-500' : 'text-gray-400'
          }`}
        />
      </button>

      <div
        ref={contentRef}
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight ?? 2000}px` : '0px',
          overflow: 'hidden',
          transition: 'max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <div className="px-4 py-4 border-t border-gray-100 bg-gray-50/50">
          {section.component}
        </div>
      </div>
    </div>
  )
}

// ─── Main Builder ─────────────────────────────────────────────────────────────

export default function Builder() {
  const [openSection, setOpenSection] = useState<SectionId>('personal')
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form')
  const [isExporting, setIsExporting] = useState(false)
  
  const store = useResumeStore() as any;
  const [localTemplate, setLocalTemplate] = useState<string>('modern');

  const handleTemplateChange = (id: string) => {
    setLocalTemplate(id); 

    if (store?.setSelectedTemplate) {
      store.setSelectedTemplate(id);
    } else if (store?.setTemplate) {
      store.setTemplate(id);
    }
  };

  const handleDownload = async () => {
    setIsExporting(true);
    await exportResumeToPDF('resume-preview', 'resume.pdf');
    setIsExporting(false);
  };

  const currentTemplate = localTemplate;

  const sections: Section[] = [
    { id: 'personal', label: 'Personal Info', icon: <User size={16} />, component: <PersonalInfoForm /> },
    { id: 'experience', label: 'Work Experience', icon: <Briefcase size={16} />, component: <ExperienceForm /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={16} />, component: <EducationForm /> },
    { id: 'skills', label: 'Skills', icon: <Wrench size={16} />, component: <SkillsForm /> },
    { id: 'projects', label: 'Projects', icon: <FolderOpen size={16} />, component: <ProjectsForm /> },
    { id: 'certifications', label: 'Certifications', icon: <Award size={16} />, component: <CertificationsForm /> },
    { id: 'profilePhoto', label: 'Profile Photo', icon: <Camera size={16} />, component: <ProfilePhotoUpload /> },
    { id: 'template', label: 'Choose Template', icon: <Layout size={16} />, component: <TemplateSelector activeTemplate={currentTemplate} onTemplateChange={handleTemplateChange} /> },
  ]

  const toggle = (id: SectionId) =>
    setOpenSection((prev) => (prev === id ? ('' as SectionId) : id))

  const FormPanel = (
    <div className="space-y-2">
      {sections.map((s) => (
        <AccordionItem
          key={s.id}
          section={s}
          isOpen={openSection === s.id}
          onToggle={() => toggle(s.id)}
        />
      ))}
    </div>
  )

  const PreviewPanel = (
    <div className="w-full h-full flex flex-col">
      <div className="bg-white shadow-xl rounded-2xl border border-gray-200 overflow-hidden h-full flex flex-col">
        {/* Mac OS Top Window Header Style */}
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
            <span className="ml-2 text-xs text-gray-400 font-mono tracking-wider">live preview window</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">A4 Standard</span>
            <button
              type="button"
              onClick={handleDownload}
              disabled={isExporting}
              className="rounded-full bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isExporting ? 'Preparing…' : 'Download PDF'}
            </button>
          </div>
        </div>
        
        {/* Scroll Box Area */}
        <div className="w-full flex-1 bg-slate-100/60 p-4 sm:p-6 md:p-8 overflow-y-auto">
          <div 
            id="resume-preview"
            key={currentTemplate} 
            className="w-full mx-auto bg-white shadow-lg border border-gray-100 p-8 sm:p-12 md:p-14 min-h-[297mm]"
            style={{ maxWidth: '800px' }}
          >
            <LivePreview templateId={currentTemplate} />
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-[#fafafa]">
      {/* Mobile Top View Tab toggler */}
      <div className="lg:hidden sticky top-0 z-30 bg-white border-b border-gray-200 flex shadow-sm">
        <button
          type="button"
          onClick={() => setMobileTab('form')}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-colors ${
            mobileTab === 'form' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/10' : 'text-gray-500'
          }`}
        >
          <Edit3 size={16} />
          Edit Form
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('preview')}
          className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-colors ${
            mobileTab === 'preview' ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50/10' : 'text-gray-500'
          }`}
        >
          <Eye size={16} />
          Live Preview
        </button>
      </div>

      {/* Main Grid Wrapper Layout Setup */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="hidden lg:flex gap-8 items-start">
          
          {/* Form Left Side Container With Max Height & Independent Scroll */}
          <div className="w-[420px] flex-shrink-0 sticky top-6 max-h-[calc(100vh-80px)] overflow-y-auto pr-1">
            <div className="mb-5">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Build your resume</h2>
              <p className="text-xs text-gray-500 mt-1">Changes are saved and updated in real-time</p>
            </div>
            {FormPanel}
          </div>

          {/* Right Side Fixed Height Live Canvas Container */}
          <div className="flex-1 sticky top-6 h-[calc(100vh-80px)] flex flex-col">
            <div className="flex items-center justify-between mb-5 flex-shrink-0">
              <h2 className="text-2xl font-black text-gray-900 tracking-tight">Live preview</h2>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shadow-sm animate-pulse">
                ✨ Auto-sync active
              </span>
            </div>
            <div className="flex-1 min-h-0">
              {PreviewPanel}
            </div>
          </div>
        </div>

        {/* Mobile Screens layout structure */}
        <div className="lg:hidden">
          {mobileTab === 'form' ? (
            <div className="max-w-xl mx-auto">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Build your resume</h2>
              {FormPanel}
            </div>
          ) : (
            <div className="w-full">
              <h2 className="text-xl font-bold text-gray-900 mb-4 px-1">Live Preview</h2>
              <div className="w-full h-[75vh]">{PreviewPanel}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}