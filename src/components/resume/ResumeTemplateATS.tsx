import { ResumeData } from "../../types/resume";

export default function ResumeTemplateATS({ data }: { data: ResumeData }) {
  if (!data) return <div className="p-8 text-center text-gray-500 font-serif font-semibold">No Resume Data Available</div>;

  // 1. Ekdam Solid Fallbacks aur Structure Normalization (Tension Khatam)
  const personal = data.personalInfo || data.personal || {};
  const summary = data.summary || "";
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const education = Array.isArray(data.education) ? data.education : [];
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white max-w-2xl mx-auto text-gray-900 font-serif">
      {/* Header - ATS Optimized */}
      <div className="mb-4">
        <h1 className="text-2xl sm:text-3xl font-bold">{personal.name || "Your Name"}</h1>
      </div>

      {/* Contact Info */}
      <div className="mb-4 text-xs sm:text-sm">
        <p className="flex flex-wrap gap-x-2 gap-y-1">
          {personal.email && <span>{personal.email}</span>}
          {personal.phone && <span>• {personal.phone}</span>}
          {personal.address && <span>• {personal.address}</span>}
          {personal.linkedin && <span>• {personal.linkedin}</span>}
          {personal.github && <span>• {personal.github}</span>}
        </p>
      </div>

      {/* Summary */}
      {summary && (
        <div className="mb-4">
          <h2 className="text-sm sm:text-base font-bold mb-1 tracking-wide">PROFESSIONAL SUMMARY</h2>
          <p className="text-xs sm:text-sm leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm sm:text-base font-bold mb-2 tracking-wide">PROFESSIONAL EXPERIENCE</h2>
          <div className="space-y-3">
            {experience.map((exp, i) => (
              <div key={i}>
                <p className="font-bold text-xs sm:text-sm">{exp?.role || exp?.position || "Role"}</p>
                <p className="text-xs sm:text-sm text-gray-700">{exp?.company || "Company"}</p>
                <p className="text-xs sm:text-sm text-gray-500">{exp?.duration || [exp?.startDate, exp?.endDate].filter(Boolean).join(" - ") || ""}</p>
                {exp?.responsibilities && Array.isArray(exp.responsibilities) && (
                  <div className="text-xs sm:text-sm mt-1 ml-4 space-y-0.5">
                    {exp.responsibilities.map((r: string, j: number) => (
                      <p key={j}>{r ? `• ${r.trim()}` : ""}</p>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm sm:text-base font-bold mb-2 tracking-wide">EDUCATION</h2>
          <div className="space-y-2">
            {education.map((edu, i) => (
              <div key={i}>
                <p className="font-bold text-xs sm:text-sm">
                  {edu?.degree || "Degree"} {edu?.branch || edu?.fieldOfStudy ? `in ${edu.branch || edu.fieldOfStudy}` : ""}
                </p>
                <p className="text-xs sm:text-sm text-gray-700">{edu?.college || edu?.school || "College/School"}</p>
                <p className="text-xs sm:text-sm text-gray-500">
                  {[
                    edu?.startYear || edu?.startDate,
                    edu?.endYear || edu?.endDate
                  ].filter(Boolean).join(" - ")}
                  {edu?.cgpa ? `, CGPA: ${edu.cgpa}` : ""}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm sm:text-base font-bold mb-1 tracking-wide">SKILLS</h2>
          <p className="text-xs sm:text-sm leading-relaxed">
            {skills
              .map(s => (typeof s === "string" ? s : s?.name || ""))
              .filter(Boolean)
              .join(", ")}
          </p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="mb-4">
          <h2 className="text-sm sm:text-base font-bold mb-2 tracking-wide">PROJECTS</h2>
          <div className="space-y-2">
            {projects.map((project, i) => (
              <div key={i}>
                <p className="font-bold text-xs sm:text-sm">{project?.name || project?.title || "Project Name"}</p>
                {project?.description && <p className="text-xs sm:text-sm text-gray-700">{project.description}</p>}
                {project?.technologies && Array.isArray(project.technologies) && project.technologies.length > 0 && (
                  <p className="text-xs sm:text-sm text-gray-600">
                    Technologies: {project.technologies.filter(Boolean).join(", ")}
                  </p>
                )}
                {(project?.github || project?.demo || project?.link) && (
                  <p className="text-xs sm:text-sm font-medium text-blue-600">
                    Links: {[project.github, project.demo, project.link].filter(Boolean).join(", ")}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div>
          <h2 className="text-sm sm:text-base font-bold mb-2 tracking-wide">CERTIFICATIONS</h2>
          <div className="space-y-1">
            {certifications.map((cert, i) => (
              <p key={i} className="text-xs sm:text-sm">
                {[cert?.name, cert?.organization || cert?.issuer, cert?.date].filter(Boolean).join(", ")}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}