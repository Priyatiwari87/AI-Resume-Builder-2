import { ResumeData } from "../../types/resume";

interface Props {
  data: any; 
}

export default function ResumeTemplateModern({ data }: Props) {
  if (!data) {
    return <div className="p-8 text-center text-gray-500">No Resume Data Available</div>;
  }

  // Fallbacks aur Structure Syncing taaki empty object par bhi crash na kare
  const personal = data?.personalInfo || data?.personal || {};
  const educationList = Array.isArray(data?.education) ? data.education : [];
  const experienceList = Array.isArray(data?.experience) ? data.experience : [];
  const skillsList = Array.isArray(data?.skills) ? data.skills : [];
  const projectsList = Array.isArray(data?.projects) ? data.projects : [];
  const certificationsList = Array.isArray(data?.certifications) ? data.certifications : [];

  return (
    <div className="w-full bg-white text-slate-900 font-sans antialiased text-left p-2">
      
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row gap-6 items-start justify-between border-b-2 border-slate-800 pb-6 mb-6">
        <div className="flex-1">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-1">
            {personal?.name || "Your Name"}
          </h1>
          <p className="text-lg font-medium text-blue-600 mb-3">
            {personal?.jobTitle || "Frontend Developer"}
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
            {personal?.email && <p>{personal.email}</p>}
            {personal?.phone && <p>• {personal.phone}</p>}
            {personal?.address && <p>• {personal.address}</p>}
          </div>

          <div className="flex gap-4 text-sm font-medium text-blue-600 mt-2">
            {personal?.linkedin && (
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className="hover:underline">
                LinkedIn
              </a>
            )}
            {personal?.github && (
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className="hover:underline">
                GitHub
              </a>
            )}
          </div>
        </div>

        {personal?.photo && (
          <img
            src={personal.photo}
            alt="Profile"
            className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-md border border-slate-200 flex-shrink-0 shadow-sm"
          />
        )}
      </div>

      {/* Summary */}
      {data?.summary && (
        <section className="mb-6">
          <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-2">
            Professional Summary
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            {data.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experienceList.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-3 border-t border-slate-200 pt-4">
            Professional Experience
          </h2>

          <div className="space-y-4">
            {experienceList.map((exp: any, i: number) => (
              <div key={i} className="text-sm">
                <div className="flex justify-between items-baseline mb-1">
                  <p className="font-bold text-slate-900">{exp?.role || exp?.position}</p>
                  <p className="text-xs text-slate-500 font-medium">{exp?.duration}</p>
                </div>
                <p className="text-slate-700 font-medium mb-1.5">{exp?.company}</p>

                {exp?.responsibilities && Array.isArray(exp.responsibilities) && exp.responsibilities.length > 0 && (
                  <ul className="list-disc ml-5 space-y-1 text-slate-600">
                    {exp.responsibilities.map((r: any, j: number) => (
                      <li key={j} className="leading-relaxed">{r ? String(r).trim() : ""}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Projects */}
      {projectsList.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-3 border-t border-slate-200 pt-4">
            Projects
          </h2>

          <div className="space-y-4">
            {projectsList.map((project: any, i: number) => (
              <div key={i} className="text-sm">
                <p className="font-bold text-slate-900 mb-1">{project?.name || project?.title}</p>
                <p className="text-slate-600 leading-relaxed mb-1">{project?.description}</p>
                {project?.technologies && (
                  <p className="text-xs text-slate-500">
                    <strong className="text-slate-700">Technologies:</strong>{" "}
                    {Array.isArray(project.technologies) ? project.technologies.filter(Boolean).join(", ") : String(project.technologies)}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {educationList.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-3 border-t border-slate-200 pt-4">
            Education
          </h2>

          <div className="space-y-3">
            {educationList.map((edu: any, i: number) => (
              <div key={i} className="text-sm">
                <div className="flex justify-between items-baseline">
                  <p className="font-bold text-slate-900">
                    {edu?.degree} {edu?.branch ? `in ${edu.branch}` : ""}
                  </p>
                  <p className="text-xs text-slate-500 font-medium">
                    {edu?.startYear || edu?.startDate} - {edu?.endYear || edu?.endDate}
                  </p>
                </div>
                <p className="text-slate-600">{edu?.college || edu?.school} {edu?.cgpa && `| GPA: ${edu.cgpa}`}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skillsList.length > 0 && (
        <section className="mb-6">
          <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-2 border-t border-slate-200 pt-4">
            Skills
          </h2>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700">
            {skillsList.map((skill: any, i: number) => (
              <span key={i} className="inline-flex items-center">
                • {typeof skill === 'string' ? skill : (skill?.name || "")}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certificationsList.length > 0 && (
        <section>
          <h2 className="text-sm font-bold text-slate-950 uppercase tracking-wider mb-3 border-t border-slate-200 pt-4">
            Certifications
          </h2>

          <div className="space-y-2 text-sm">
            {certificationsList.map((cert: any, i: number) => (
              <div key={i} className="flex justify-between items-baseline">
                <p className="font-semibold text-slate-800">
                  {cert?.name} — <span className="text-slate-500 font-normal">{cert?.organization}</span>
                </p>
                <p className="text-xs text-slate-400">{cert?.date}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}