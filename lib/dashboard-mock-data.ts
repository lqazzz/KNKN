import { ScreeningResult, AssessmentQuestion, AssessmentResult, Interview, CandidateBriefing, Pipeline, KPIMetric } from './dashboard-types';

export const mockScreeningResults: ScreeningResult[] = [
  {
    id: 'screen-1',
    candidateId: 'cand-1',
    overallScore: 92,
    technicalScore: 95,
    cultureFitScore: 88,
    communicationScore: 90,
    verdict: 'pass',
    explanation:
      'Candidate demonstrates exceptional technical skills with strong experience in React and TypeScript. Excellent communication skills and cultural alignment.',
    strengths: [
      '10+ years full-stack development',
      'Expert in React, Node.js, TypeScript',
      'Strong system design knowledge',
      'Excellent communication skills',
      'Leadership experience',
    ],
    weaknesses: ['Limited DevOps experience', 'No blockchain background'],
    recommendations: [
      'Schedule technical interview immediately',
      'Prepare system design questions',
      'Discuss team leadership approach',
      'Offer competitive package',
    ],
    screenedAt: new Date(),
  },
  {
    id: 'screen-2',
    candidateId: 'cand-2',
    overallScore: 78,
    technicalScore: 80,
    cultureFitScore: 75,
    communicationScore: 72,
    verdict: 'pass',
    explanation:
      'Good technical foundation with 6 years experience. Demonstrates solid fundamentals but could improve communication clarity.',
    strengths: ['Solid Python skills', 'Database optimization experience', 'Team player', 'Quick learner'],
    weaknesses: ['Limited frontend exposure', 'Weak presentation skills'],
    recommendations: ['Schedule 1st round interview', 'Focus on collaboration examples', 'Prepare coding challenge'],
    screenedAt: new Date(),
  },
  {
    id: 'screen-3',
    candidateId: 'cand-3',
    overallScore: 55,
    technicalScore: 50,
    cultureFitScore: 65,
    communicationScore: 58,
    verdict: 'review',
    explanation: 'Borderline candidate with relevant experience but skill gaps in key areas. Requires deep technical interview.',
    strengths: ['Domain knowledge', 'Problem-solving approach', 'Motivated'],
    weaknesses: ['Outdated technology stack', 'Limited scalability experience', 'Communication gaps'],
    recommendations: ['Consider for junior role', 'Intensive technical assessment', 'Training program required'],
    screenedAt: new Date(),
  },
];

export const mockAssessmentQuestions: AssessmentQuestion[] = [
  {
    id: 'q1',
    type: 'multiple-choice',
    question: 'What is the time complexity of binary search?',
    options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(1)'],
    correctAnswer: 'O(log n)',
    difficulty: 'easy',
    category: 'Algorithms',
  },
  {
    id: 'q2',
    type: 'multiple-choice',
    question: 'Which of the following is NOT a React hook?',
    options: ['useState', 'useContext', 'useRender', 'useEffect'],
    correctAnswer: 'useRender',
    difficulty: 'medium',
    category: 'React',
  },
  {
    id: 'q3',
    type: 'coding',
    question: 'Write a function to reverse a string without using built-in methods.',
    difficulty: 'medium',
    category: 'Programming',
  },
  {
    id: 'q4',
    type: 'essay',
    question: 'Describe your approach to solving complex system design problems.',
    difficulty: 'hard',
    category: 'System Design',
  },
];

export const mockAssessmentResults: AssessmentResult[] = [
  {
    id: 'result-1',
    candidateId: 'cand-1',
    score: 88,
    totalQuestions: 10,
    correctAnswers: 9,
    timeSpent: 45,
    answers: [
      { questionId: 'q1', answer: 'O(log n)', correct: true },
      { questionId: 'q2', answer: 'useRender', correct: true },
      { questionId: 'q3', answer: 'function reverse(str) { ... }', correct: true },
    ],
    categoryScores: [
      { category: 'Algorithms', score: 95, maxScore: 100 },
      { category: 'React', score: 90, maxScore: 100 },
      { category: 'System Design', score: 80, maxScore: 100 },
    ],
  },
];

export const mockInterviews: Interview[] = [
  {
    id: 'int-1',
    candidateId: 'cand-1',
    candidateName: 'John Doe',
    jobId: 'job-1',
    jobPosition: 'Senior Software Engineer',
    scheduledDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    duration: 60,
    interviewers: ['Alice Johnson', 'Bob Smith'],
    interviewerEmail: 'alice.johnson@company.com',
    status: 'scheduled',
    notes: 'Technical interview round 1',
    meetingLink: 'https://zoom.us/j/123456789',
  },
  {
    id: 'int-2',
    candidateId: 'cand-2',
    candidateName: 'Jane Smith',
    jobId: 'job-2',
    jobPosition: 'Full Stack Developer',
    scheduledDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
    duration: 45,
    interviewers: ['Charlie Davis'],
    interviewerEmail: 'charlie.davis@company.com',
    status: 'scheduled',
    notes: 'Initial screening interview',
    meetingLink: 'https://zoom.us/j/987654321',
  },
  {
    id: 'int-3',
    candidateId: 'cand-3',
    candidateName: 'Mike Johnson',
    jobId: 'job-1',
    jobPosition: 'Senior Software Engineer',
    scheduledDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    duration: 60,
    interviewers: ['Alice Johnson'],
    interviewerEmail: 'alice.johnson@company.com',
    status: 'scheduled',
    notes: 'System design interview',
    meetingLink: 'https://meet.google.com/abc-defg-hij',
  },
  {
    id: 'int-4',
    candidateId: 'cand-4',
    candidateName: 'Sarah Williams',
    jobId: 'job-3',
    jobPosition: 'Product Manager',
    scheduledDate: new Date(Date.now() + 21 * 24 * 60 * 60 * 1000),
    duration: 45,
    interviewers: ['Diana Prince'],
    interviewerEmail: 'diana.prince@company.com',
    status: 'scheduled',
    notes: 'Product thinking interview',
    meetingLink: 'https://zoom.us/j/456789123',
  },
  {
    id: 'int-5',
    candidateId: 'cand-5',
    candidateName: 'Alex Chen',
    jobId: 'job-2',
    jobPosition: 'Full Stack Developer',
    scheduledDate: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    duration: 45,
    interviewers: ['Charlie Davis'],
    interviewerEmail: 'charlie.davis@company.com',
    status: 'completed',
    notes: 'Round 1 - Strong performance',
    feedback: 'Excellent technical skills, good communication',
    feedbackScore: 92,
    meetingLink: 'https://zoom.us/j/555555555',
  },
  {
    id: 'int-6',
    candidateId: 'cand-6',
    candidateName: 'Emma Rodriguez',
    jobId: 'job-1',
    jobPosition: 'Senior Software Engineer',
    scheduledDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    duration: 90,
    interviewers: ['Alice Johnson', 'Bob Smith', 'Eve Martinez'],
    interviewerEmail: 'alice.johnson@company.com',
    status: 'scheduled',
    notes: 'Final round interview',
    meetingLink: 'https://zoom.us/j/777777777',
  },
  {
    id: 'int-7',
    candidateId: 'cand-7',
    candidateName: 'James Wilson',
    jobId: 'job-4',
    jobPosition: 'DevOps Engineer',
    scheduledDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000),
    duration: 60,
    interviewers: ['Frank Thompson'],
    interviewerEmail: 'frank.thompson@company.com',
    status: 'scheduled',
    notes: 'Infrastructure review',
    meetingLink: 'https://meet.google.com/xyz-qwerty-asdf',
  },
  {
    id: 'int-8',
    candidateId: 'cand-8',
    candidateName: 'Olivia Brown',
    jobId: 'job-3',
    jobPosition: 'Product Manager',
    scheduledDate: new Date(Date.now() + 28 * 24 * 60 * 60 * 1000),
    duration: 60,
    interviewers: ['Diana Prince', 'Grace Park'],
    interviewerEmail: 'diana.prince@company.com',
    status: 'scheduled',
    notes: 'Behavioral and PM fit interview',
    meetingLink: 'https://zoom.us/j/888888888',
  },
];

export const mockCandidateBriefings: CandidateBriefing[] = [
  {
    candidateId: 'cand-1',
    candidateName: 'John Doe',
    appliedPosition: 'Senior Software Engineer',
    cvSummary: '10+ years full-stack development with React, Node.js, and TypeScript expertise.',
    assessmentScore: 88,
    screeningScore: 92,
    suggestedQuestions: [
      'Tell us about your experience with system design at scale',
      'How do you approach technical debt in large projects?',
      'Describe a challenging problem you solved and your approach',
      'How do you mentor junior developers?',
    ],
    cultureFitAnalysis: 'Strong alignment with team values, demonstrated leadership and collaboration skills.',
    recommendedFocusAreas: ['DevOps practices', 'Cloud architecture', 'Team management'],
  },
];

export const mockPipelineData: Pipeline[] = [
  { stage: 'applied', count: 150, percentage: 100 },
  { stage: 'screening', count: 45, percentage: 30 },
  { stage: 'assessment', count: 18, percentage: 12 },
  { stage: 'interview', count: 8, percentage: 5 },
  { stage: 'offer', count: 3, percentage: 2 },
  { stage: 'hired', count: 2, percentage: 1 },
];

export const mockDashboardStats = {
  totalApplications: 150,
  passedScreening: 45,
  passedAssessment: 18,
  scheduled: 8,
  hired: 2,
  averageTimeToHire: 28,
  conversionRate: 1.3,
  costPerHire: 2500,
};

export const mockChartData = [
  { name: 'Week 1', applications: 40, hired: 0, offers: 1 },
  { name: 'Week 2', applications: 35, hired: 0, offers: 2 },
  { name: 'Week 3', applications: 45, hired: 1, offers: 1 },
  { name: 'Week 4', applications: 30, hired: 1, offers: 1 },
];

export const getRandomCandidate = () => {
  const candidates = [
    { name: 'John Doe', email: 'john@example.com', position: 'Senior Software Engineer' },
    { name: 'Jane Smith', email: 'jane@example.com', position: 'Full Stack Developer' },
    { name: 'Mike Johnson', email: 'mike@example.com', position: 'DevOps Engineer' },
    { name: 'Sarah Williams', email: 'sarah@example.com', position: 'Product Manager' },
  ];
  return candidates[Math.floor(Math.random() * candidates.length)];
};

export const getRandomScreeningResult = (): ScreeningResult => {
  return mockScreeningResults[Math.floor(Math.random() * mockScreeningResults.length)];
};
