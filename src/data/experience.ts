export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  responsibilities: string[];
  contributions: string[];
  tools: string[];
}

// Leave empty until internships or work experience are added.
export const EXPERIENCE_DATA: ExperienceEntry[] = [];
