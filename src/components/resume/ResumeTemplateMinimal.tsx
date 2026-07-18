import { ResumeData } from "../../types/resume";

export default function ResumeTemplateMinimal({ data }: { data: ResumeData }) {
  if (!data) return <div className="p-8 text-center text-gray-500">No Resume Data Available</div>;

  // 🔥 SAFE DATA LAYER: Defensively handles missing objects or arrays
  const personal = data?.personalInfo || data?.personal || {};
  const experience = Array.isArray(data?.experience) ? data.experience : [];
  const education = Array.isArray(data?.education) ? data.education : [];
  const skills = Array.isArray(data?.skills) ? data.skills : [];
  const projects = Array.isArray(data?.projects) ? data.projects : [];
  const certifications = Array.isArray(data?.certifications) ? data.certifications : [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-2xl mx-auto font-sans text-gray-900 bg-white text-left">
      {/* Header */}
      <div className="mb-6 pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold mb-3">{personal?.name || "Your Name"}</h1>
        <div className="text-xs sm:text-sm text-gray-700 space-y-1">
          {(personal?.email || personal?.phone) && (
            <p>
              {personal?.email || ""} {personal?.email && personal?.phone ? " | " : ""} {personal?.phone || ""}
            </p>
          )}
          {(personal?.address || personal?.location) && <p>{personal.address || personal.location}</p>}
          <div className="flex gap-3 flex-wrap">
            {personal?.linkedin && <a href={personal.linkedin} target="_blank" rel="noreferrer" className="text-blue-600 underline hover:text-blue-800">LinkedIn</a>}
            {personal?.github && <a href={personal.github} target="_blank" rel="noreferrer" className="text-blue-600 underline hover:text-blue-800">GitHub</a>}
          </div>
        </div>
      </div>

      {/* Summary */}
      {data?.summary && (
        <div className="mb-6">
          <h2 className="text-base sm:text-lg font-bold mb-2">Summary</h2>
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed">{data.summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base sm:text-lg font-bold mb-3">Experience</h2>
          <div className="space-y-4">
            {experience.map((exp: any, i) => (
              <div key={exp?.id || i}>
                <p className="font-bold text-sm sm:text-base">{exp?.role || exp?.position || "Role"}</p>
                <p className="text-xs sm:text-sm text-gray-700 mb-1">
                  {exp?.company || "Company"} {exp?.duration ? `• ${exp.duration}` : ""}
                </p>
                {exp?.responsibilities && Array.isArray(exp.responsibilities) && (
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
          <h2 className="text-base sm:text-lg font-bold mb-3">Education</h2>
          <div className="space-y-2">
            {education.map((edu: any, i) => (
              <div key={edu?.id || i}>
                <p className="font-bold text-sm sm:text-base">{edu?.degree || "Degree"}</p>
                <p className="text-xs sm:text-sm text-gray-700">
                  {edu?.college || edu?.school}
                  {(edu?.startYear || edu?.startDate) ? ` • ${edu.startYear || edu.startDate}` : ""}
                  {(edu?.endYear || edu?.endDate) ? `-${edu.endYear || edu.endDate}` : ""}
                  {edu?.cgpa ? ` • GPA: ${edu.cgpa}` : ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base sm:text-lg font-bold mb-2">Skills</h2>
          <p className="text-xs sm:text-sm text-gray-700">
            {skills
              .map((s: any) => (typeof s === "object" ? s?.name || s?.title : s))
              .filter(Boolean)
              .join(" • ")}
          </p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-6">
          <h2 className="text-base sm:text-lg font-bold mb-3">Projects</h2>
          <div className="space-y-3">
            {projects.map((project: any, i) => (
              <div key={project?.id || i}>
                <p className="font-bold text-sm sm:text-base">{project?.name || project?.title || "Project"}</p>
                {project?.description && <p className="text-xs sm:text-sm text-gray-700">{project.description}</p>}
                {project?.technologies && Array.isArray(project.technologies) && project.technologies.length > 0 && (
                  <p className="text-xs text-gray-500 mt-0.5">Tech: {project.technologies.filter(Boolean).join(", ")}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <h2 className="text-base sm:text-lg font-bold mb-2">Certifications</h2>
          <div className="space-y-1">
            {certifications.map((cert: any, i) => (
              <p key={cert?.id || i} className="text-xs sm:text-sm text-gray-700">
                {cert?.name || "Certification"} {cert?.organization ? `• ${cert.organization}` : ""} {cert?.date ? `• ${cert.date}` : ""}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}