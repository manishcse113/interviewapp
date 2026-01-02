export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  employmentType: string;
  roleType: string;
  experienceLevel: string;
  salaryRange: {
    min: number;
    max: number;
  };
  description: string;
  skills: string[];
  postedDate: Date;
  slotsAvailable: number;
  aiInterviewAvailable: boolean;
  linkedInUrl: string;
}

export interface FilterState {
  roleType: string[];
  experienceLevel: string[];
  location: string[];
  salaryRange: {
    min: number;
    max: number;
  } | null;
  interviewAvailable: boolean;
}
