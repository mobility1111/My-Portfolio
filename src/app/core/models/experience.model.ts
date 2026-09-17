export interface Experience {
  company: string;
  role: string;
  startDate: string;
  endDate?: string; // undefined means "Present"
  description: string;
  responsibilities: string[];
  technologies: string[];
}