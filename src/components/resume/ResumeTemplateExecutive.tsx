// src/components/resume/ResumeTemplateExecutive.tsx
import React from "react";
import { ResumeData } from "../../types/resume";

const ResumeTemplateExecutive: React.FC<{ data: ResumeData }> = ({ data }) => {
  if (!data) return <div className="p-8 text-center text-gray-500">No Resume Data Available</div>;

  // 🔥 SAFE DATA LAYER: Strict fallbacks setup
  const personal = data?.personalInfo || data?.personal || {};
  const experience = Array.isArray(data?.experience) ? data.experience : [];
  const education = Array.isArray(data?.education) ? data.education : [];
  const skills = Array.isArray(data?.skills) ? data.skills : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const certifications = Array.isArray(data?.certifications) ? data.certifications : [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white max-w-2xl mx-auto text-gray-900 text-left">
      {/* Elegant Header */}
      <div className="mb-8 pb-6 border-b-4 border-gray-900">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
          {personal?.photo && (
            <img
              src={personal.photo}
              alt="Profile"
              className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg border-2 border-gray-900"
            />
          )}
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-2">
              {personal?.name || "Your Name"}
            </h1>
            <div className="space-y-1 text-xs sm:text-sm text-gray-600">
              {personal?.email && <p>{personal.email}</p>}
              {personal?.phone && <p>{personal.phone}</p>}
              {(personal?.address || personal?.location) && <p>{personal.address || personal.location}</p>}
              <div className="flex gap-3 flex-wrap pt-1">
                {personal?.linkedin && <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-blue-700 underline">LinkedIn</a>}
                {personal?.github && <a href={personal.github} target="_blank" rel="noreferrer" className="text-blue-700 underline">GitHub</a>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {data?.summary && (
        <div className="mb-8">
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">{data.summary}</p>
        </div>
      )}

      {/* Experience Section */}
      {experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            PROFESSIONAL EXPERIENCE
          </h2>
          <div className="space-y-6">
            {experience.map((exp: any, i) => (
              <div key={exp?.id || i}>
                <div className="flex justify-between items-start gap-3 mb-2">
                  <div>
                    <p className="font-bold text-sm sm:text-base text-gray-900">{exp?.role || exp?.position || "Role"}</p>
                    <p className="text-sm sm:text-base text-gray-600">{exp?.company || "Company"}</p>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">{exp?.duration}</p>
                </div>
                {exp?.responsibilities && Array.isArray(exp.responsibilities) && (
                  <ul className="ml-4 space-y-1">
                    {exp.responsibilities.map((r: string, j: number) => (
                      <li key={j} className="text-xs sm:text-sm text-gray-700 flex gap-2">
                        <span className="text-gray-400">—</span>
                        <span>{r ? String(r).trim() : ""}</span>
                      </li>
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
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            EDUCATION
          </h2>
          <div className="space-y-4">
            {education.map((edu: any, i) => (
              <div key={edu?.id || i} className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-bold text-sm sm:text-base text-gray-900">{edu?.degree || "Degree"}</p>
                  <p className="text-sm text-gray-600">{edu?.college || edu?.school}</p>
                  <p className="text-xs sm:text-sm text-gray-500">
                    {edu?.branch || edu?.field || ""}
                    {edu?.cgpa ? ` • GPA: ${edu.cgpa}` : ""}
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">
                  {edu?.startYear || edu?.startDate || ""}–{edu?.endYear || edu?.endDate || ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            CORE COMPETENCIES
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {skills.map((skill: any, i) => {
              const skillName = typeof skill === 'object' ? skill?.name || skill?.title : skill;
              if (!skillName) return null;

              return (
                <div key={i} className="text-xs sm:text-sm text-gray-700 p-2 bg-gray-50 rounded">
                  • {skillName}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            KEY PROJECTS
          </h2>
          <div className="space-y-4">
            {projects.map((project: any, i) => (
              <div key={project?.id || i}>
                <p className="font-bold text-sm sm:text-base text-gray-900">{project?.name || project?.title || "Project Name"}</p>
                {project?.description && <p className="text-xs sm:text-sm text-gray-700 mb-1">{project.description}</p>}
                {project?.technologies && Array.isArray(project.technologies) && project.technologies.length > 0 && (
                  <p className="text-xs text-gray-600">Technologies: {project.technologies.filter(Boolean).join(", ")}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            PROFESSIONAL CERTIFICATIONS
          </h2>
          <div className="space-y-2">
            {certifications.map((cert: any, i) => (
              <p key={cert?.id || i} className="text-xs sm:text-sm text-gray-700">
                <span className="font-semibold">{cert?.name || "Certification"}</span>
                {cert?.organization ? ` • ${cert.organization}` : ""}
                {cert?.date ? ` • ${cert.date}` : ""}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResumeTemplateExecutive;