export type InterviewType = 'AI' | 'Hybrid' | 'Human';
export type InterviewStatus = 'Not Started' | 'In Progress' | 'Completed';

export interface AdminJob {
  id: string;
  jobId: string;
  jobTitle: string;
  department: string;
  interviewType: InterviewType;
  applicantsCount: number;
  interviewStatus: InterviewStatus;
  shortlistedCount: number;
  createdDate: string;
  description: string;
  interviewFlow: {
    step: number;
    title: string;
    type: string;
  }[];
  interviewRules: {
    attemptsAllowed: number;
    timeLimit: string;
    passingScore: number;
  };
}

export interface FilterState {
  jobTitle: string;
  department: string[];
  interviewStatus: InterviewStatus[];
  dateRange: {
    from: string;
    to: string;
  } | null;
  interviewType: InterviewType[];
}

export type CandidateStatus = 'Applied' | 'Screening' | 'Interview' | 'Shortlisted' | 'Rejected' | 'Hired';

export interface Candidate {
  id: string;
  candidateId: string;
  name: string;
  email: string;
  phone: string;
  jobTitle: string;
  jobId: string;
  department: string;
  appliedDate: string;
  status: CandidateStatus;
  matchScore: number;
  interviewType: InterviewType;
  interviewDate?: string;
  interviewScore?: number;
  location: string;
  experience: string;
  resume: string;
}

export interface CandidateFilterState {
  search: string;
  jobTitle: string[];
  department: string[];
  status: CandidateStatus[];
  interviewType: InterviewType[];
  matchScoreRange: {
    min: number;
    max: number;
  } | null;
}