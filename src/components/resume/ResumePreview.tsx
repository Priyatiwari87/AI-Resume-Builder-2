import { useResumeStore } from '../../store/useResumeStore';

// Apne saare bne hue templates ko yahan import karein
import ResumeTemplateModern from './ResumeTemplateModern';
import ResumeTemplateProfessional from './ResumeTemplateProfessional'; 
import ResumeTemplateMinimal from './ResumeTemplateMinimal';       
import ResumeTemplateClassic from './ResumeTemplateClassic';       

// Ek Registry Object banayein jo ID ko Component se map kare
const TEMPLATE_COMPONENTS: Record<string, React.ComponentType<{ data: any }>> = {
  modern: ResumeTemplateModern,
  professional: ResumeTemplateProfessional,
  minimal: ResumeTemplateMinimal,
  classic: ResumeTemplateClassic,
};

export default function ResumePreview() {
  const { selectedTemplate, resumeData } = useResumeStore();

  const CurrentTemplateComponent = TEMPLATE_COMPONENTS[selectedTemplate] || ResumeTemplateModern;

  return (
    // Is outer container me flex center alignment aur background settings sahi ki hain
    <div className="w-full bg-slate-900/40 dark:bg-zinc-900/50 p-4 sm:p-6 rounded-2xl min-h-[75vh] flex items-start justify-center overflow-y-auto border border-slate-800">
      
      {/* Real A4 Paper dimensions aur shadow add kiya hai */}
      <div className="w-full max-w-[210mm] min-h-[297mm] bg-white text-black shadow-2xl rounded-md p-8 sm:p-12 transition-all duration-300 my-auto">
        {/* Dynamic component render ho rha hai */}
        <CurrentTemplateComponent data={resumeData} />
      </div>

    </div>
  );
}