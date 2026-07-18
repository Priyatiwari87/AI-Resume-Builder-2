import type { ResumeData } from '../../types/resume';

export interface ResumeScoreResult {
  score: number;
  atsScore: number;
  keywordMatch: number;
  suggestions: string[];
  keywords: string[];
  summary: string;
}

const DEFAULT_KEYWORDS = [
  'react',
  'typescript',
  'javascript',
  'node',
  'python',
  'sql',
  'aws',
  'docker',
  'agile',
  'leadership',
  'communication',
  'design',
  'testing',
];

function normalize(value?: string) {
  return String(value ?? '').toLowerCase();
}

function collectText(data: ResumeData) {
  const personal = data.personal || data.personalInfo || {};
  const skills = Array.isArray(data.skills) ? data.skills : [];
  const experience = Array.isArray(data.experience) ? data.experience : [];
  const education = Array.isArray(data.education) ? data.education : [];
  const projects = Array.isArray(data.projects) ? data.projects : [];
  const certifications = Array.isArray(data.certifications) ? data.certifications : [];

  const skillText = skills
    .map((skill) => (typeof skill === 'string' ? skill : skill?.name || skill?.title || ''))
    .join(' ');

  const experienceText = experience
    .map((exp) => [exp?.role, exp?.position, exp?.company, exp?.description].join(' '))
    .join(' ');

  const educationText = education
    .map((edu) => [edu?.degree, edu?.school, edu?.college, edu?.fieldOfStudy, edu?.branch].join(' '))
    .join(' ');

  const projectText = projects
    .map((project) => [project?.name, project?.title, project?.description].join(' '))
    .join(' ');

  const certText = certifications.map((cert) => [cert?.name, cert?.issuer, cert?.organization].join(' ')).join(' ');

  return [
    personal.name,
    personal.title,
    personal.jobTitle,
    personal.email,
    data.summary,
    skillText,
    experienceText,
    educationText,
    projectText,
    certText,
  ]
    .join(' ')
    .toLowerCase();
}

export async function analyzeResumeContent(data: ResumeData): Promise<ResumeScoreResult> {
  const text = collectText(data);
  const keywords = DEFAULT_KEYWORDS.filter((keyword) => text.includes(keyword));
  const keywordMatch = Math.round((keywords.length / DEFAULT_KEYWORDS.length) * 100);

  const sectionsPresent = [
    Boolean(data.summary),
    Array.isArray(data.experience) && data.experience.length > 0,
    Array.isArray(data.education) && data.education.length > 0,
    Array.isArray(data.skills) && data.skills.length > 0,
    Array.isArray(data.projects) && data.projects.length > 0,
    Array.isArray(data.certifications) && data.certifications.length > 0,
  ].filter(Boolean).length;

  const atsScore = Math.min(100, Math.round(40 + sectionsPresent * 8 + keywordMatch * 0.3));
  const score = Math.min(100, Math.round(atsScore * 0.7 + keywordMatch * 0.3));

  const suggestions = [
    !data.summary ? 'Add a short professional summary.' : '',
    !(Array.isArray(data.experience) && data.experience.length > 0) ? 'Add at least one experience entry.' : '',
    !(Array.isArray(data.education) && data.education.length > 0) ? 'Include your education details.' : '',
    !(Array.isArray(data.skills) && data.skills.length > 0) ? 'List relevant skills and tools.' : '',
    keywords.length < 4 ? 'Add more role-relevant keywords to improve ATS matching.' : '',
  ].filter(Boolean);

  if (import.meta.env.VITE_OPENAI_API_KEY) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a resume optimization assistant. Return concise JSON with score, atsScore, keywordMatch, suggestions, and summary.',
            },
            {
              role: 'user',
              content: `Analyze this resume data and provide a short JSON response. Resume data: ${JSON.stringify(data)}`,
            },
          ],
        }),
      });

      if (response.ok) {
        const payload = await response.json();
        const content = payload?.choices?.[0]?.message?.content || '';
        const parsed = JSON.parse(content);
        return {
          score: Math.max(score, parsed.score ?? score),
          atsScore: Math.max(atsScore, parsed.atsScore ?? atsScore),
          keywordMatch: Math.max(keywordMatch, parsed.keywordMatch ?? keywordMatch),
          suggestions: parsed.suggestions?.length ? parsed.suggestions : suggestions,
          keywords,
          summary: parsed.summary || 'Resume review generated using AI-assisted analysis.',
        };
      }
    } catch (error) {
      console.warn('AI resume scoring fallback used', error);
    }
  }

  return {
    score,
    atsScore,
    keywordMatch,
    suggestions,
    keywords,
    summary: 'Resume review generated with a keyword-aware ATS scoring model.',
  };
}
