import React from "react";
import { ResumeData } from "../../types/resume";

export default function ResumeTemplateCreative({ data }: { data: ResumeData }) {
  if (!data) return <div className="p-8 text-center text-gray-500">No Resume Data Available</div>;

  // 🔥 CRASH-PROOF LAYER: Strict parsing for every collection structure
  const personal = data?.personalInfo || data?.personal || {};
  const experience = Array.isArray(data?.experience) ? data.experience : [];
  const education = Array.isArray(data?.education) ? data.education : [];
  const skills = Array.isArray(data?.skills) ? data.skills : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const certifications = Array.isArray(data?.certifications) ? data.certifications : [];

  return (
    <div className="max-w-2xl mx-auto bg-white text-gray-900 shadow-xl rounded-lg overflow-hidden font-sans text-left flex flex-col sm:flex-row min-h-[600px]">
      
      {/* Sidebar (Colored/Creative Track) */}
      <div className="w-full sm:w-1/3 bg-gradient-to-b from-purple-700 to-indigo-800 text-white p-6 flex flex-col justify-between">
        <div>
          {/* Profile Picture Fallback logic */}
          {personal?.photo && (
            <div className="mb-4 flex justify-center sm:justify-start">
              <img
                src={personal.photo}
                alt="Profile"
                className="w-24 h-24 object-cover rounded-full border-4 border-white/20 shadow-md"
              />
            </div>
          )}
          
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight mb-1 text-center sm:text-left">
            {personal?.name || "Your Name"}
          </h1>
          {(personal?.title || personal?.jobTitle) && (
            <p className="text-xs font-medium text-purple-200 uppercase tracking-wider mb-6 text-center sm:text-left">
              {personal.title || personal.jobTitle}
            </p>
          )}

          {/* Contact Details Grid */}
          <div className="space-y-3 text-xs text-purple-100 border-t border-white/10 pt-4 word-break">
            {personal?.email && (
              <p className="break-all">
                <span className="font-semibold block text-white/60 text-[10px] uppercase tracking-widest">Email</span>
                {personal.email}
              </p>
            )}
            {personal?.phone && (
              <p>
                <span className="font-semibold block text-white/60 text-[10px] uppercase tracking-widest">Phone</span>
                {personal.phone}
              </p>
            )}
            {(personal?.address || personal?.location) && (
              <p>
                <span className="font-semibold block text-white/60 text-[10px] uppercase tracking-widest">Location</span>
                {personal.address || personal.location}
              </p>
            )}
          </div>
        </div>

        {/* Social Links Mapping */}
        <div className="flex gap-3 flex-wrap mt-6 pt-4 border-t border-white/10 justify-center sm:justify-start">
          {personal?.linkedin && (
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-purple-100 transition-colors">
              LinkedIn
            </a>
          )}
          {personal?.github && (
            <a href={personal.github} target="_blank" rel="noreferrer" className="text-xs bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-purple-100 transition-colors">
              GitHub
            </a>
          )}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="w-full sm:w-2/3 p-6 sm:p-8 space-y-6 bg-slate-50/50">
        
        {/* Summary */}
        {data?.summary && (
          <div>
            <h2 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-2">About Me</h2>
            <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-normal">{data.summary}</p>
          </div>
        )}

        {/* Experience Content Loop */}
        {experience.length > 0 && (
          <div>
            <h2 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-3 border-b border-indigo-100 pb-1">Work History</h2>
            <div className="space-y-4">
              {experience.map((exp: any, i) => (
                <div key={exp?.id || i} className="relative pl-4 border-l-2 border-purple-200">
                  <div className="absolute w-2 h-2 bg-purple-500 rounded-full -left-[5px] top-1.5" />
                  <div className="flex justify-between items-baseline gap-2 flex-wrap">
                    <h3 className="font-bold text-sm text-gray-900">{exp?.role || exp?.position || "Role"}</h3>
                    <span className="text-[11px] font-medium text-gray-500 whitespace-nowrap">{exp?.duration}</span>
                  </div>
                  <h4 className="text-xs font-semibold text-purple-700 mb-1">{exp?.company || "Company"}</h4>
                  
                  {exp?.responsibilities && Array.isArray(exp.responsibilities) && (
                    <ul className="text-xs text-gray-600 space-y-1 ml-4 list-disc mt-1">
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

        {/* Projects Space */}
        {projects.length > 0 && (
          <div>
            <h2 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-3 border-b border-indigo-100 pb-1">Featured Projects</h2>
            <div className="space-y-3">
              {projects.map((project: any, i) => (
                <div key={project?.id || i} className="p-3 bg-white rounded-lg border border-slate-200/80 shadow-sm">
                  <div className="flex justify-between items-center mb-0.5">
                    <h3 className="font-bold text-xs sm:text-sm text-gray-900">{project?.name || project?.title || "Project"}</h3>
                    {(project?.link || project?.demo || project?.github) && (
                      <a href={project.link || project.demo || project.github} target="_blank" rel="noreferrer" className="text-[11px] text-purple-600 font-medium hover:underline">
                        View Project
                      </a>
                    )}
                  </div>
                  {project?.description && <p className="text-xs text-gray-600 leading-relaxed">{project.description}</p>}
                  
                  {/* 🔥 FIXED: Crash Safe Technologies Loop */}
                  {project?.technologies && Array.isArray(project.technologies) && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {project.technologies.filter(Boolean).map((tech: string, tid: number) => (
                        <span key={tid} className="bg-purple-50 text-purple-700 text-[10px] px-1.5 py-0.5 rounded font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Grid Setup for Education & Skills */}
        <div className="grid grid-cols-1 gap-4 pt-1">
          {/* Education Block */}
          {education.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-3 border-b border-indigo-100 pb-1">Education</h2>
              <div className="space-y-3">
                {education.map((edu: any, i) => (
                  <div key={edu?.id || i} className="text-xs">
                    <div className="flex justify-between items-baseline gap-2">
                      <h3 className="font-bold text-gray-900">{edu?.degree || "Degree"}</h3>
                      <span className="text-[10px] text-gray-500 whitespace-nowrap">
                        {edu?.startYear || edu?.startDate || ""}–{edu?.endYear || edu?.endDate || ""}
                      </span>
                    </div>
                    <p className="text-gray-600">{edu?.college || edu?.school}</p>
                    {edu?.cgpa && <p className="text-[11px] text-purple-600 font-medium">GPA/Marks: {edu.cgpa}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills Badges Ecosystem */}
          {skills.length > 0 && (
            <div>
              <h2 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-3 border-b border-indigo-100 pb-1">Expertise</h2>
              <div className="flex flex-wrap gap-1.5">
                {skills.map((skill: any, i) => {
                  const skillName = typeof skill === 'object' ? skill?.name || skill?.title : skill;
                  if (!skillName) return null;

                  return (
                    <span key={i} className="bg-slate-200/70 border border-slate-300/40 text-gray-800 px-2 py-0.5 rounded text-xs font-medium">
                      {skillName}
                    </span>
                  );
                })}
              </div>
            </div>
          )}

          {/* Certifications Block */}
          {certifications.length > 0 && (
            <div className="mt-2">
              <h2 className="text-xs font-bold text-indigo-700 uppercase tracking-widest mb-3 border-b border-indigo-100 pb-1">Certifications</h2>
              <div className="space-y-2">
                {certifications.map((cert: any, i) => (
                  <div key={cert?.id || i} className="text-xs flex justify-between items-baseline gap-2">
                    <p className="text-gray-700">
                      <span className="font-semibold text-gray-900">{cert?.name || "Certification"}</span>
                      {cert?.organization ? ` • ${cert.organization}` : ""}
                    </p>
                    <span className="text-[10px] text-gray-500 whitespace-nowrap">{cert?.date || ""}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}