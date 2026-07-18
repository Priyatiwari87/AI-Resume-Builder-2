import { ResumeData } from "../../types/resume";

export default function ResumeTemplateDeveloper({ data }: { data: ResumeData }) {
  if (!data) return <div className="p-8 text-center text-gray-500">No Resume Data Available</div>;

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-white max-w-2xl mx-auto text-gray-900">
      {/* Elegant Header */}
      <div className="mb-8 pb-6 border-b-4 border-gray-900">
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-start sm:items-center">
          {data.personal?.photo && (
            <img
              src={data.personal.photo}
              alt="Profile"
              className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-lg border-2 border-gray-900"
            />
          )}
          <div className="flex-1">
            <h1 className="text-3xl sm:text-4xl font-serif font-bold text-gray-900 mb-2">{data.personal?.name}</h1>
            <div className="space-y-2 text-xs sm:text-sm text-gray-600">
              <p>{data.personal?.email}</p>
              <p>{data.personal?.phone}</p>
              {data.personal?.address && <p>{data.personal.address}</p>}
            </div>
          </div>
        </div>
      </div>

      {/* Professional Summary */}
      {data.summary && (
        <div className="mb-8">
          <p className="text-xs sm:text-sm text-gray-700 leading-relaxed italic">{data.summary}</p>
        </div>
      )}

      {/* Experience Section */}
      {data.experience.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            PROFESSIONAL EXPERIENCE
          </h2>
          <div className="space-y-6">
            {data.experience.map((exp, i) => (
              <div key={i}>
                <div className="flex justify-between items-start gap-3 mb-2">
                  <div>
                    <p className="font-bold text-sm sm:text-base text-gray-900">{exp.role || exp.position}</p>
                    <p className="text-sm sm:text-base text-gray-600">{exp.company}</p>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">{exp.duration || [exp.startDate, exp.endDate].filter(Boolean).join(" - ")}</p>
                </div>
                <ul className="ml-4 space-y-1">
                  {(exp.responsibilities || []).map((r: string, j: number) => (
                    <li key={j} className="text-xs sm:text-sm text-gray-700 flex gap-2">
                      <span className="text-gray-400">—</span>
                      <span>{r.trim()}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            EDUCATION
          </h2>
          <div className="space-y-4">
            {data.education.map((edu, i) => (
              <div key={i} className="flex justify-between items-start gap-3">
                <div>
                  <p className="font-bold text-sm sm:text-base text-gray-900">{edu.degree}</p>
                  <p className="text-sm text-gray-600">{edu.college || edu.school}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{edu.branch || edu.fieldOfStudy} • GPA: {edu.cgpa || ""}</p>
                </div>
                <p className="text-xs sm:text-sm text-gray-500 whitespace-nowrap">{edu.startYear || edu.startDate}–{edu.endYear || edu.endDate}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {data.skills.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            CORE COMPETENCIES
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {data.skills.map((skill, i) => (
              <div key={i} className="text-xs sm:text-sm text-gray-700 p-2 bg-gray-50 rounded">
                • {typeof skill === 'string' ? skill : skill.name}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {data.projects.length > 0 && (
        <div className="mb-8">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            KEY PROJECTS
          </h2>
          <div className="space-y-4">
            {data.projects.map((project, i) => (
              <div key={i}>
                <p className="font-bold text-sm sm:text-base text-gray-900">{project.name || project.title}</p>
                <p className="text-xs sm:text-sm text-gray-700 mb-1">{project.description}</p>
                <p className="text-xs text-gray-600">Technologies: {(project.technologies || []).join(", ")}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {data.certifications.length > 0 && (
        <div>
          <h2 className="text-lg sm:text-xl font-serif font-bold text-gray-900 mb-4 pb-2 border-b-2 border-gray-300">
            PROFESSIONAL CERTIFICATIONS
          </h2>
          <div className="space-y-2">
            {data.certifications.map((cert, i) => (
              <p key={i} className="text-xs sm:text-sm text-gray-700">
                <span className="font-semibold">{cert.name}</span> • {cert.organization || cert.issuer} • {cert.date}
              </p>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}