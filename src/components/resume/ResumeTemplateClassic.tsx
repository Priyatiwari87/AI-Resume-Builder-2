import React from "react";
import { ResumeData } from "../../types/resume";

export default function ResumeTemplateClassic({ data }: { data: ResumeData }) {
  if (!data) return <div className="p-8 text-center text-gray-500">No Resume Data Available</div>;

  // 🔥 CRASH-PROOF LAYER: Har array aur object ka strict fallback setup
  const personal = data?.personalInfo || data?.personal || {};
  const experience = Array.isArray(data?.experience) ? data.experience : [];
  const education = Array.isArray(data?.education) ? data.education : [];
  const skills = Array.isArray(data?.skills) ? data.skills : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const certifications = Array.isArray(data?.certifications) ? data.certifications : [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white max-w-2xl mx-auto text-gray-900 font-serif text-left">
      {/* Header */}
      <div className="text-center mb-6 pb-4 border-b-2 border-gray-800">
        <h1 className="text-3xl sm:text-4xl font-bold uppercase tracking-wide mb-2">
          {personal?.name || "Your Name"}
        </h1>
        <div className="text-xs sm:text-sm text-gray-600 flex flex-wrap justify-center gap-x-3 gap-y-1">
          {personal?.email && <span>{personal.email}</span>}
          {personal?.phone && <span>• {personal.phone}</span>}
          {(personal?.address || personal?.location) && <span>• {personal.address || personal.location}</span>}
        </div>
        <div className="text-xs sm:text-sm text-blue-800 flex justify-center gap-4 mt-2">
          {personal?.linkedin && (
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="underline hover:text-blue-900">
              LinkedIn
            </a>
          )}
          {personal?.github && (
            <a href={personal.github} target="_blank" rel="noreferrer" className="underline hover:text-blue-900">
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* Summary */}
      {data?.summary && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5 mb-2">
            Professional Summary
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-sans">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5 mb-3">
            Experience
          </h2>
          <div className="space-y-4">
            {experience.map((exp: any, i) => (
              <div key={exp?.id || i} className="text-xs sm:text-sm">
                <div className="flex justify-between font-bold text-gray-900">
                  <span>{exp?.role || exp?.position || "Position"}</span>
                  <span className="font-normal text-gray-600 text-xs">{exp?.duration}</span>
                </div>
                <div className="italic text-gray-700 mb-1.5">{exp?.company || "Company Name"}</div>
                
                {exp?.responsibilities && Array.isArray(exp.responsibilities) && (
                  <ul className="list-disc ml-5 space-y-1 text-gray-700 font-sans text-xs sm:text-sm">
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

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5 mb-3">
            Projects
          </h2>
          <div className="space-y-4">
            {projects.map((project: any, i) => (
              <div key={project?.id || i} className="text-xs sm:text-sm">
                <div className="flex justify-between font-bold text-gray-900 mb-0.5">
                  <span>{project?.name || project?.title || "Project"}</span>
                  {(project?.link || project?.demo || project?.github) && (
                    <a href={project.link || project.demo || project.github} target="_blank" rel="noreferrer" className="text-xs text-blue-700 font-normal underline">
                      Link
                    </a>
                  )}
                </div>
                {project?.description && <p className="text-gray-700 font-sans mb-1">{project.description}</p>}
                
                {/* 🔥 BUG FIX: Crash Proof technologies join */}
                {project?.technologies && Array.isArray(project.technologies) && project.technologies.length > 0 && (
                  <p className="text-xs text-gray-500 italic">
                    Tools & Technologies: {project.technologies.filter(Boolean).join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5 mb-3">
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu: any, i) => (
              <div key={edu?.id || i} className="text-xs sm:text-sm">
                <div className="flex justify-between font-bold text-gray-900">
                  <span>{edu?.degree || "Degree"}</span>
                  <span className="font-normal text-gray-600 text-xs">
                    {edu?.startYear || edu?.startDate || ""} – {edu?.endYear || edu?.endDate || ""}
                  </span>
                </div>
                <div className="text-gray-700">
                  {edu?.college || edu?.school}
                  {(edu?.branch || edu?.field) ? ` — ${edu.branch || edu.field}` : ""}
                  {edu?.cgpa ? ` (GPA: ${edu.cgpa})` : ""}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5 mb-2">
            Skills
          </h2>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-sans">
            {skills
              .map((s: any) => (typeof s === "object" ? s?.name || s?.title : s))
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-gray-800 border-b border-gray-300 pb-0.5 mb-2">
            Certifications
          </h2>
          <div className="space-y-1.5 text-xs sm:text-sm">
            {certifications.map((cert: any, i) => (
              <div key={cert?.id || i} className="flex justify-between text-gray-700">
                <span>
                  <strong className="text-gray-900">{cert?.name || "Certification"}</strong>
                  {cert?.organization ? ` — ${cert.organization}` : ""}
                </span>
                <span className="text-xs text-gray-500">{cert?.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}