import { ResumeData } from "../../types/resume";

export default function ResumeTemplateProfessional({ data }: { data: ResumeData }) {
  if (!data) return <div className="p-8 text-center text-gray-500">No Resume Data Available</div>;

  // 🔥 100% SAFE DATA LAYER: Normalizes and prepares fallbacks defensively
  const personalInfo = data?.personalInfo || data?.personal || {};
  const experience = Array.isArray(data?.experience) ? data.experience : [];
  const education = Array.isArray(data?.education) ? data.education : [];
  const skills = Array.isArray(data?.skills) ? data.skills : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const certifications = Array.isArray(data?.certifications) ? data.certifications : [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white border-l-4 border-blue-600 max-w-2xl mx-auto text-gray-900 shadow-md font-sans text-left">
      {/* Header */}
      <div className="mb-6 pb-4 border-b-2 border-gray-300">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">
          {personalInfo?.name || "Your Name"}
        </h1>
        {(personalInfo?.title || personalInfo?.jobTitle) && (
          <p className="text-sm font-semibold text-blue-600 uppercase tracking-wider mb-2">
            {personalInfo.title || personalInfo.jobTitle}
          </p>
        )}
        <div className="text-xs sm:text-sm text-gray-700 space-y-1">
          <p>
            {personalInfo?.email && <span>{personalInfo.email}</span>}
            {personalInfo?.phone && (
              <span>
                {personalInfo?.email ? ' | ' : ''}
                {personalInfo.phone}
              </span>
            )}
          </p>
          {(personalInfo?.address || personalInfo?.location) && (
            <p>{personalInfo.address || personalInfo.location}</p>
          )}
          <div className="flex gap-3 flex-wrap pt-1">
            {personalInfo?.linkedin && (
              <a href={personalInfo.linkedin} className="text-blue-600 underline text-xs" target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            )}
            {personalInfo?.github && (
              <a href={personalInfo.github} className="text-blue-600 underline text-xs" target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Summary */}
      {data?.summary && (
        <div className="mb-6">
          <h2 className="text-sm sm:text-base font-bold text-gray-900 mb-2 uppercase tracking-widest border-b border-gray-200 pb-1">Summary</h2>
          <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm sm:text-base font-bold text-gray-900 mb-3 uppercase tracking-widest border-b border-gray-200 pb-1">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp: any, i) => (
              <div key={exp?.id || i}>
                <div className="flex justify-between items-start gap-2 mb-1">
                  <p className="font-bold text-sm sm:text-base text-gray-900">{exp?.role || exp?.position || "Role"}</p>
                  <p className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">{exp?.duration}</p>
                </div>
                <p className="text-xs sm:text-sm text-gray-700 font-medium mb-1">{exp?.company || "Company"}</p>
                
                {exp?.responsibilities && Array.isArray(exp.responsibilities) && exp.responsibilities.length > 0 && (
                  <ul className="text-xs sm:text-sm text-gray-700 space-y-1 ml-4 list-disc">
                    {exp.responsibilities.map((r: string, j: number) => (
                      <li key={j}>{r ? String(r).trim() : ""}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm sm:text-base font-bold text-gray-900 mb-3 uppercase tracking-widest border-b border-gray-200 pb-1">Education</h2>
          <div className="space-y-3">
            {education.map((edu: any, i) => (
              <div key={edu?.id || i} className="flex justify-between items-start gap-2">
                <div>
                  <p className="font-bold text-sm sm:text-base text-gray-900">{edu?.degree || "Degree"}</p>
                  <p className="text-xs sm:text-sm text-gray-700">
                    {edu?.college || edu?.school} {(edu?.branch || edu?.field) ? `| ${edu.branch || edu?.field}` : ""}
                  </p>
                  {edu?.cgpa && <p className="text-xs text-gray-600 font-medium">GPA/Marks: {edu.cgpa}</p>}
                </div>
                <p className="text-xs sm:text-sm text-gray-600 whitespace-nowrap">
                  {edu?.startYear || edu?.startDate ? `${edu.startYear || edu.startDate}` : ""}
                  {edu?.endYear || edu?.endDate ? ` - ${edu.endYear || edu.endDate}` : ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm sm:text-base font-bold text-gray-900 mb-2 uppercase tracking-widest border-b border-gray-200 pb-1">Skills</h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill: any, i) => {
              const skillName = typeof skill === 'object' ? skill?.name || skill?.title : skill;
              if (!skillName) return null;
              
              return (
                <span key={i} className="bg-gray-100 border border-gray-200 text-gray-800 px-2.5 py-1 rounded text-xs font-medium">
                  {skillName}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm sm:text-base font-bold text-gray-900 mb-3 uppercase tracking-widest border-b border-gray-200 pb-1">Projects</h2>
          <div className="space-y-3">
            {projects.map((project: any, i) => (
              <div key={project?.id || i}>
                <div className="flex justify-between items-center">
                  <p className="font-bold text-sm sm:text-base text-gray-900">{project?.title || project?.name || "Project"}</p>
                  {(project?.link || project?.demo || project?.github) && (
                    <a href={project.link || project.demo || project.github} target="_blank" rel="noreferrer" className="text-xs text-blue-600 underline">
                      Live Project
                    </a>
                  )}
                </div>
                {project?.description && <p className="text-xs sm:text-sm text-gray-700 mt-0.5">{project.description}</p>}
                {project?.technologies && Array.isArray(project.technologies) && project.technologies.length > 0 && (
                  <p className="text-xs text-gray-600 mt-1">Tech Stack: {project.technologies.filter(Boolean).join(", ")}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <h2 className="text-sm sm:text-base font-bold text-gray-900 mb-2 uppercase tracking-widest border-b border-gray-200 pb-1">Certifications</h2>
          <div className="space-y-2">
            {certifications.map((cert: any, i) => (
              <p key={cert?.id || i} className="text-xs sm:text-sm text-gray-800">
                <span className="font-semibold">{cert?.name}</span>{' '}
                {cert?.organization || cert?.issuer ? `• ${cert.organization || cert?.issuer}` : ""}{' '}
                {cert?.date ? `• ${cert.date}` : ""}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}