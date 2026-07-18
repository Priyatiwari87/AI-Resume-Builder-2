import { ResumeData } from "../types/resume";

export interface ResumeScore {
  score: number;
  suggestions: string[];
  completion: number; // percentage
  missingSections: string[];
}

export function calculateResumeScore(data: ResumeData): ResumeScore {
  let score = 0;
  const suggestions: string[] = [];
  const missingSections: string[] = [];

  // Personal Info (award partial points for partially-completed info)
  const personal = data.personal || ({} as any);
  let personalPoints = 0;
  if (personal.name && personal.name.trim().length > 0) personalPoints += 7;
  if (personal.email && personal.email.trim().length > 0) personalPoints += 7;
  if (personal.phone && personal.phone.trim().length > 0) personalPoints += 6;
  if (personalPoints > 0) {
    score += personalPoints;
    // suggest any missing personal fields
    const missingPersonal: string[] = [];
    if (!personal.name || personal.name.trim().length === 0) missingPersonal.push("name");
    if (!personal.email || personal.email.trim().length === 0) missingPersonal.push("email");
    if (!personal.phone || personal.phone.trim().length === 0) missingPersonal.push("phone");
    if (missingPersonal.length > 0) {
      suggestions.push(`Complete your personal information: add ${missingPersonal.join(", ")}.`);
      missingSections.push("Personal Information");
    }
  } else {
    suggestions.push("Add complete personal information (name, email, phone).");
    missingSections.push("Personal Information");
  }

  // Education
  if (data.education.length > 0) {
    score += 15;
  } else {
    suggestions.push("Add at least one education entry.");
    missingSections.push("Education");
  }

  // Experience
  if (data.experience.length > 0) {
    score += 20;
  } else {
    suggestions.push("Add professional experience.");
    missingSections.push("Experience");
  }

  // Skills
  if (data.skills.length > 0) {
    score += 15;
  } else {
    suggestions.push("Add technical and soft skills.");
    missingSections.push("Skills");
  }

  // Projects
  if (data.projects.length > 0) {
    score += 15;
  } else {
    suggestions.push("Add projects with descriptions and links.");
    missingSections.push("Projects");
  }

  // Certifications
  if (data.certifications.length > 0) {
    score += 5;
  } else {
    suggestions.push("Add certifications to strengthen your profile.");
    missingSections.push("Certifications");
  }

  // Summary
  if (data.summary) {
    score += 10;
  } else {
    suggestions.push("Write a professional summary.");
    missingSections.push("Summary");
  }

  const completion = Math.min(100, Math.round(score));

  return { score: Math.round(score), suggestions, completion, missingSections };
}
