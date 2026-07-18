import React, { useEffect, useMemo, useState } from 'react';
import { useResumeStore } from '../store/resumeStore';
import { exportResumeData } from '../services/export/exportService';
import { analyzeResumeContent } from '../services/ai/ResumeScoringService';
import { createShareLink, loadSharedResume } from '../services/share/shareService';
import { useUIStore } from '../store/uiStore';

const themes = [
  { id: 'classic', name: 'Classic Blue', accent: 'from-blue-600 to-sky-500', font: 'font-sans' },
  { id: 'modern', name: 'Modern Slate', accent: 'from-slate-700 to-slate-900', font: 'font-serif' },
  { id: 'creative', name: 'Creative Mint', accent: 'from-emerald-500 to-teal-500', font: 'font-mono' },
];

export default function Preview() {
  const [isExporting, setIsExporting] = useState(false);
  const [score, setScore] = useState<{ score: number; atsScore: number; keywordMatch: number; suggestions: string[]; keywords: string[]; summary: string } | null>(null);
  const [shareLink, setShareLink] = useState('');
  const [shareMode, setShareMode] = useState<'view' | 'edit'>('view');
  const store = useResumeStore() as any;
  const resumeData = store?.data || store?.resumeData || {};
  const { theme: uiTheme, setTheme } = useUIStore();
  const [selectedTheme, setSelectedTheme] = useState(themes[0].id);
  const [fontFamily, setFontFamily] = useState('font-sans');

  const personal = resumeData?.personal || resumeData?.personalInfo || {};
  const education = resumeData?.education || [];
  const experience = resumeData?.experience || [];
  const skills = resumeData?.skills || [];
  const projects = resumeData?.projects || [];

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sharedData = loadSharedResume(params.get('share'));
    if (sharedData) {
      store.setResumeData?.(sharedData as Record<string, unknown>);
    }
  }, [store]);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem('resume-theme');
    if (savedTheme) {
      setSelectedTheme(savedTheme);
      const themeConfig = themes.find((item) => item.id === savedTheme);
      if (themeConfig) setFontFamily(themeConfig.font);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    analyzeResumeContent(resumeData).then((result) => {
      if (mounted) setScore(result);
    });
    return () => {
      mounted = false;
    };
  }, [resumeData]);

  const accentClass = useMemo(() => themes.find((item) => item.id === selectedTheme)?.accent || themes[0].accent, [selectedTheme]);
  const fontClass = useMemo(() => themes.find((item) => item.id === selectedTheme)?.font || 'font-sans', [selectedTheme]);

  const handleExport = async (format: 'pdf' | 'docx' | 'markdown' | 'json') => {
    setIsExporting(true);
    try {
      await exportResumeData(format, resumeData, 'resume');
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = () => {
    const link = createShareLink({ ...resumeData, shareMode });
    setShareLink(link);
  };

  const handleThemeChange = (themeId: string) => {
    setSelectedTheme(themeId);
    const selected = themes.find((item) => item.id === themeId);
    if (selected) {
      setFontFamily(selected.font);
      window.localStorage.setItem('resume-theme', themeId);
    }
  };

  return (
    <div id="resume-preview-page" className={`w-full bg-white text-slate-800 p-6 sm:p-8 shadow-inner border border-gray-200/60 rounded-md font-sans min-h-[850px] flex flex-col justify-between select-none ${fontClass}`}>
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2">
            <button type="button" onClick={() => handleExport('pdf')} disabled={isExporting} className="rounded-full bg-slate-900 px-3 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70">📄 PDF</button>
            <button type="button" onClick={() => handleExport('docx')} disabled={isExporting} className="rounded-full bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70">📝 DOCX</button>
            <button type="button" onClick={() => handleExport('markdown')} disabled={isExporting} className="rounded-full bg-emerald-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70">📘 Markdown</button>
            <button type="button" onClick={() => handleExport('json')} disabled={isExporting} className="rounded-full bg-violet-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-70">🧩 JSON</button>
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={() => setShareMode('view')} className={`rounded-full px-3 py-2 text-sm font-semibold ${shareMode === 'view' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700'}`}>View Only</button>
            <button type="button" onClick={() => handleShare()} className="rounded-full bg-purple-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-purple-700">🔗 Share</button>
          </div>
        </div>

        {shareLink && (
          <div className="mb-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700">
            Share link: <a className="break-all text-blue-600 underline" href={shareLink}>{shareLink}</a>
          </div>
        )}

        <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900">AI Resume Score</p>
              <p className="text-xs text-slate-500">ATS compatibility and keyword match insights</p>
            </div>
            {score && (
              <div className="flex flex-wrap gap-3 text-sm">
                <span className="rounded-full bg-white px-3 py-1 text-slate-700 shadow-sm">Score: {score.score}/100</span>
                <span className="rounded-full bg-white px-3 py-1 text-slate-700 shadow-sm">ATS: {score.atsScore}/100</span>
                <span className="rounded-full bg-white px-3 py-1 text-slate-700 shadow-sm">Keywords: {score.keywordMatch}%</span>
              </div>
            )}
          </div>
          {score && (
            <div className="mt-3 space-y-2 text-sm text-slate-700">
              <p className="font-medium">{score.summary}</p>
              <ul className="list-disc pl-5">
                {score.suggestions.map((item, index) => <li key={index}>{item}</li>)}
              </ul>
            </div>
          )}
        </div>

        <div className="mb-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-2 text-sm font-semibold text-slate-900">Theme Customization</p>
          <div className="flex flex-wrap gap-2">
            {themes.map((theme) => (
              <button key={theme.id} type="button" onClick={() => handleThemeChange(theme.id)} className={`rounded-full border px-3 py-2 text-sm ${selectedTheme === theme.id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-200 bg-white text-slate-700'}`}>
                {theme.name}
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
            <span>UI theme:</span>
            <select className="rounded border border-slate-300 px-2 py-1" value={uiTheme} onChange={(event) => setTheme(event.target.value as 'light' | 'dark' | 'system')}>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System</option>
            </select>
          </div>
        </div>

        {/* Header Section */}
        <div className={`border-b-2 ${accentClass.includes('blue') ? 'border-blue-600' : accentClass.includes('slate') ? 'border-slate-700' : 'border-emerald-600'} pb-4 flex justify-between items-start gap-4`}>
          <div className="flex-1">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 uppercase">
              {personal.name || 'Your Full Name'}
            </h2>
            <p className={`text-sm font-medium mt-0.5 ${accentClass.includes('blue') ? 'text-blue-600' : accentClass.includes('slate') ? 'text-slate-700' : 'text-emerald-600'}`}>
              {personal.title || 'Target Job Title'}
            </p>
          </div>

          {/* Contact Details Grid */}
          <div className="text-right text-[11px] space-y-1 text-slate-600 shrink-0 font-mono">
            {personal.email && (
              <div className="flex items-center justify-end gap-1">
                <span>{personal.email}</span>
                <span className="text-blue-500">✉</span>
              </div>
            )}
            {personal.phone && (
              <div className="flex items-center justify-end gap-1">
                <span>{personal.phone}</span>
                <span className="text-blue-500">📞</span>
              </div>
            )}
            {(personal.location || personal.address) && (
              <div className="flex items-center justify-end gap-1">
                <span>{personal.location || personal.address}</span>
                <span className="text-blue-500">📍</span>
              </div>
            )}
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-5">
          
          {/* Left Column: Experience & Projects */}
          <div className="md:col-span-2 space-y-5">
            {/* Professional Experience */}
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-gray-200 pb-1 mb-2">
                Professional Experience
              </h3>
              <div className="space-y-3">
                {experience.length > 0 ? (
                  experience.map((exp: any, idx: number) => (
                    <div key={exp.id || idx} className="text-xs">
                      <div className="flex justify-between font-semibold text-slate-900">
                        <span>{exp.position || exp.role || 'Position Title'}</span>
                        <span className="text-[10px] font-normal text-slate-500 font-mono">
                          {exp.duration || `${exp.startDate || 'Start'} — ${exp.current ? 'Present' : (exp.endDate || 'End')}`}
                        </span>
                      </div>
                      <div className="text-[11px] text-blue-600 font-medium mb-1">
                        {exp.company}{exp.location ? `, ${exp.location}` : ''}
                      </div>
                      {exp.responsibilities && Array.isArray(exp.responsibilities) ? (
                        <ul className="text-[11px] text-slate-600 space-y-0.5 ml-4 list-disc leading-relaxed">
                          {exp.responsibilities.map((r: string, j: number) => (
                            <li key={j}>{r?.trim()}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-[11px] text-slate-600 leading-relaxed whitespace-pre-line">
                          {exp.description || 'Key achievements and responsibilities.'}
                        </p>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-[11px] text-slate-400 italic">No experience added yet.</p>
                )}
              </div>
            </div>

            {/* Projects */}
            {projects.length > 0 && (
              <div>
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-gray-200 pb-1 mb-2">
                  Key Projects
                </h3>
                <div className="space-y-2">
                  {projects.map((proj: any, idx: number) => (
                    <div key={proj.id || idx} className="text-xs">
                      <div className="flex justify-between font-semibold text-slate-900">
                        <span>{proj.title || proj.name || 'Project Title'}</span>
                        {proj.link && (
                          <span className={`text-[10px] font-normal font-mono underline max-w-[180px] truncate ${accentClass.includes('blue') ? 'text-blue-500' : accentClass.includes('slate') ? 'text-slate-700' : 'text-emerald-600'}`}>
                            {proj.link}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 leading-relaxed mt-0.5">
                        {proj.description || 'Brief description of what you built.'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Skills & Education */}
          <div className="space-y-5">
            {/* Core Skills */}
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-gray-200 pb-1 mb-2">
                Core Expertise
              </h3>
              <div className="flex flex-wrap gap-1">
                {skills.length > 0 ? (
                  skills.map((skill: any, index: number) => {
                    // ✅ Fixed object pattern fallback checking
                    const targetSkillName = typeof skill === 'object' ? skill?.name || skill?.title : skill;
                    if (!targetSkillName) return null;

                    return (
                      <span 
                        key={index} 
                        className="text-[10px] bg-slate-50 border border-slate-200 rounded px-1.5 py-0.5 text-slate-700 font-medium"
                      >
                        {targetSkillName}
                      </span>
                    );
                  })
                ) : (
                  <p className="text-[11px] text-slate-400 italic">No skills listed.</p>
                )}
              </div>
            </div>

            {/* Education History */}
            <div>
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider border-b border-gray-200 pb-1 mb-2">
                Education
              </h3>
              <div className="space-y-2">
                {education.length > 0 ? (
                  education.map((edu: any, idx: number) => (
                    <div key={edu.id || idx} className="text-[11px]">
                      <div className="font-semibold text-slate-900">{edu.degree || 'Degree'}</div>
                      <div className="text-slate-600">{edu.college || edu.school || 'University'}</div>
                      {(edu.startYear || edu.startDate || edu.endYear || edu.endDate) && (
                        <div className="text-[9px] text-slate-400 font-mono mt-0.5">
                          {edu.startYear || edu.startDate} — {edu.current ? 'Present' : (edu.endYear || edu.endDate)}
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-[11px] text-slate-400 italic">No education history.</p>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Professional Footer */}
      <div className="border-t border-gray-100 pt-3 mt-6 text-center text-[9px] text-slate-400 tracking-wider">
        Generated via AI Resume Builder
      </div>
    </div>
  );
}