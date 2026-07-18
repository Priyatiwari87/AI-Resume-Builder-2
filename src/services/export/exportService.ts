import { Packer, Document, Paragraph, HeadingLevel, TextRun } from 'docx';
import { exportResumeToPDF } from '../pdf/pdfExport';
import type { ResumeData } from '../../types/resume';

export type ExportFormat = 'pdf' | 'docx' | 'markdown' | 'json';

function buildMarkdown(data: ResumeData) {
  const personal = data.personal || data.personalInfo || {};
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const education = Array.isArray(data.education) ? data.education : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];

  return [
    `# ${personal.name || 'Resume'}`,
    '',
    `${personal.title || 'Professional'}`,
    '',
    `Email: ${personal.email || ''}`,
    `Phone: ${personal.phone || ''}`,
    `Location: ${personal.location || personal.address || ''}`,
    '',
    '## Summary',
    data.summary || 'Add a summary to strengthen your profile.',
    '',
    '## Skills',
    skills.map((skill) => (typeof skill === 'string' ? skill : skill?.name || skill?.title || '')).filter(Boolean).join(', '),
    '',
    '## Experience',
    ...experience.map((exp) => `- ${exp?.role || exp?.position || 'Role'} at ${exp?.company || 'Company'} (${exp?.startDate || ''}${exp?.endDate ? ` - ${exp.endDate}` : ''})`),
    '',
    '## Education',
    ...education.map((edu) => `- ${edu?.degree || 'Degree'} at ${edu?.school || edu?.college || 'School'}`),
    '',
    '## Projects',
    ...projects.map((project) => `- ${project?.name || project?.title || 'Project'}: ${project?.description || ''}`),
  ].join('\n');
}

function buildDocx(data: ResumeData) {
  const personal = data.personal || data.personalInfo || {};
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const education = Array.isArray(data.education) ? data.education : [];

  return new Document({
    sections: [
      {
        properties: {},
        children: [
          new Paragraph({ heading: HeadingLevel.TITLE, children: [new TextRun({ text: personal.name || 'Resume', bold: true })] }),
          new Paragraph({ children: [new TextRun({ text: personal.title || 'Professional', italics: true })] }),
          new Paragraph({ children: [new TextRun({ text: `${personal.email || ''} | ${personal.phone || ''}` })] }),
          new Paragraph({ children: [new TextRun({ text: data.summary || 'Professional summary goes here.' })] }),
          new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: 'Skills' })] }),
          new Paragraph({ children: [new TextRun({ text: skills.map((skill) => (typeof skill === 'string' ? skill : skill?.name || skill?.title || '')).filter(Boolean).join(', ') || 'Add skills.' })] }),
          new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: 'Experience' })] }),
          ...experience.map((exp) => new Paragraph({ children: [new TextRun({ text: `• ${exp?.role || exp?.position || 'Role'} at ${exp?.company || 'Company'}` })] })),
          new Paragraph({ heading: HeadingLevel.HEADING_2, children: [new TextRun({ text: 'Education' })] }),
          ...education.map((edu) => new Paragraph({ children: [new TextRun({ text: `• ${edu?.degree || 'Degree'} at ${edu?.school || edu?.college || 'School'}` })] })),
        ],
      },
    ],
  });
}

async function downloadBlob(blob: Blob, fileName: string) {
  const url = window.URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  anchor.click();
  window.URL.revokeObjectURL(url);
}

export async function exportResumeData(format: ExportFormat, data: ResumeData, fileName = 'resume') {
  if (format === 'pdf') {
    await exportResumeToPDF('resume-preview-page', `${fileName}.pdf`);
    return;
  }

  if (format === 'markdown') {
    const blob = new Blob([buildMarkdown(data)], { type: 'text/markdown;charset=utf-8' });
    await downloadBlob(blob, `${fileName}.md`);
    return;
  }

  if (format === 'json') {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
    await downloadBlob(blob, `${fileName}.json`);
    return;
  }

  if (format === 'docx') {
    const doc = buildDocx(data);
    const blob = await Packer.toBlob(doc);
    await downloadBlob(blob, `${fileName}.docx`);
  }
}
