// Candidate Types
export type CandidateStatus = 'new' | 'reviewing' | 'shortlisted' | 'interviewed' | 'offered' | 'hired' | 'rejected';

export interface Candidate {
  id: string;
  name: string;
  email: string;
  phone: string;
  position: string;
  experience: number;
  age?: number;
  matchScore: number; // 0-100
  testScore?: number; // 0-100
  interviewScore?: number; // 0-100
  hrInterviewer?: string; // HR person assigned
  status: CandidateStatus;
  evaluationDate: Date;
  cvUrl: string;
  profileImage?: string;
  gender?: string;
  education: {
    degree: string;
    field: string;
    school: string;
  };
  skills: { name: string; level: number }[]; // 0-100
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  tags: string[];
  notes?: string;
}

// CV Upload Types
export interface CVUpload {
  id: string;
  candidateId: string;
  candidateName: string;
  candidateEmail: string;
  jobPosition: string;
  uploadedAt: Date;
  status: 'uploaded' | 'screening' | 'assessed' | 'interviewed' | 'hired' | 'rejected';
  progress: number; // 0-100
}

// Screening Result Types
export interface ScreeningResult {
  id: string;
  candidateId: string;
  overallScore: number; // 0-100
  technicalScore: number;
  cultureFitScore: number;
  communicationScore: number;
  verdict: 'pass' | 'fail' | 'review';
  explanation: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  aiExplanations: {
    factor: string;
    score: number;
    reason: string;
  }[];
  screenedAt: Date;
}

// Assessment Types
export interface AssessmentQuestion {
  id: string;
  type: 'multiple-choice' | 'coding' | 'essay';
  question: string;
  options?: string[];
  correctAnswer?: string;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  timeLimit?: number; // seconds
}

export interface AssessmentResult {
  id: string;
  candidateId: string;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  answers: {
    questionId: string;
    answer: string;
    correct: boolean;
  }[];
  categoryScores: {
    category: string;
    score: number;
    maxScore: number;
  }[];
  completedAt: Date;
}

// Interview Types
export type InterviewStatus = 'scheduled' | 'completed' | 'rescheduled' | 'cancelled';

export interface Interview {
  id: string;
  candidateId: string;
  candidateName: string;
  jobId: string;
  jobPosition: string;
  scheduledDate: Date;
  duration: number; // minutes
  interviewers: string[];
  interviewerEmail?: string;
  status: InterviewStatus;
  notes?: string;
  feedbackScore?: number;
  meetingLink?: string;
  feedback?: string;
}

// Briefing Types
export interface CandidateBriefing {
  candidateId: string;
  candidateName: string;
  appliedPosition: string;
  cvSummary: string;
  assessmentScore: number;
  screeningScore: number;
  suggestedQuestions: string[];
  redFlags?: string[];
  cultureFitAnalysis: string;
  recommendedFocusAreas: string[];
  keyStrengths: string[];
}

// KPI Types
export interface KPIMetric {
  label: string;
  value: number | string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  icon?: string;
}

// Pipeline Types
export interface Pipeline {
  stage: CandidateStatus;
  count: number;
  percentage: number;
}

// Dashboard Stats
export interface DashboardStats {
  totalApplications: number;
  passedScreening: number;
  passedAssessment: number;
  scheduled: number;
  hired: number;
  averageTimeToHire: number;
  conversionRate: number;
  costPerHire: number;
}

// Explainable AI
export interface AIExplanation {
  id: string;
  candidateId: string;
  scoreBreakdown: {
    skillsMatch: { score: number; explanation: string };
    experienceMatch: { score: number; explanation: string };
    cultureFit: { score: number; explanation: string };
    communicationSkills: { score: number; explanation: string };
  };
  overallReasoning: string;
  confidence: number;
  explainedAt: Date;
}

// Blind Recruitment
export interface BlindReviewData {
  candidateId: string;
  originalName: string;
  blindId: string;
  hiddenFields: {
    age: boolean;
    gender: boolean;
    profileImage: boolean;
    school: boolean;
  };
}

// Audit Log
export interface AuditLog {
  id: string;
  userId: string;
  action: string;
  targetType: 'candidate' | 'interview' | 'email' | 'assessment';
  targetId: string;
  details: Record<string, any>;
  timestamp: Date;
  ipAddress?: string;
}

// Email Types
export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'initial' | 'rejection' | 'interview_invite' | 'offer' | 'follow_up';
}

export interface EmailLog {
  id: string;
  candidateId: string;
  candidateEmail: string;
  subject: string;
  body: string;
  sentDate: Date;
  status: 'sent' | 'bounced' | 'opened' | 'clicked';
}

// Notification Types
export type NotificationType = 'interview_scheduled' | 'test_reminder' | 'test_result' | 'interview_reminder' | 'hr_message' | 'result_notification';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  actionUrl?: string;
  actionLabel?: string;
  createdAt: Date;
  senderId?: string; // HR person who sent it
}

// Time Slot Types
export interface TimeSlot {
  id: string;
  date: Date;
  startTime: string; // HH:MM format
  endTime: string; // HH:MM format
  hrName: string;
  available: boolean;
}

// User Requirements (for HR to evaluate against)
export interface PositionRequirements {
  positionId: string;
  title: string;
  minExperience: number;
  desiredExperience: number;
  requiredSkills: string[];
  preferredSkills: string[];
  minAge?: number;
  educationRequirement: string;
  salaryRange?: { min: number; max: number };
  otherRequirements?: string[];
}
