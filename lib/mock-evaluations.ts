export interface CVEvaluation {
  matchScore: number
  matchPercentage: string
  jobTitle: string
  experience: {
    years: number
    summary: string
    previousRoles: string[]
  }
  education: {
    degree: string
    field: string
    institution: string
  }
  strengths: string[]
  weaknesses: string[]
  recommendations: string[]
  skills: Array<{
    name: string
    match: number
  }>
}

// 10 diverse mock evaluation profiles
const evaluations: CVEvaluation[] = [
  {
    matchScore: 92,
    matchPercentage: '92%',
    jobTitle: 'Senior HR Manager - Recruitment Focus',
    experience: {
      years: 8,
      summary: 'Experienced HR professional with 8 years in recruitment, talent management, and organizational development at Fortune 500 companies.',
      previousRoles: [
        'HR Manager at TechCorp (2020-Present)',
        'Recruitment Specialist at GlobalBiz (2018-2020)',
        'HR Coordinator at StartupHub (2016-2018)',
      ],
    },
    education: {
      degree: 'Master of Business Administration',
      field: 'Human Resources Management',
      institution: 'University of Business Excellence',
    },
    strengths: [
      'Strong experience with ATS systems and recruitment automation',
      'Proven track record in reducing time-to-hire by 40%',
      'Excellent communication and team leadership skills',
      'Familiar with AI-driven recruitment tools',
      'Strong understanding of talent metrics and analytics',
    ],
    weaknesses: [
      'Limited experience with international recruitment',
      'Could strengthen knowledge in emerging HR technologies',
    ],
    recommendations: [
      'Schedule first interview focusing on AI tool experience',
      'Request portfolio of past recruitment campaigns',
      'Discuss team size and recruitment volume experience',
      'Excellent fit - recommend moving to next round',
    ],
    skills: [
      { name: 'Recruitment', match: 95 },
      { name: 'HR Management', match: 90 },
      { name: 'ATS Systems', match: 88 },
      { name: 'Team Leadership', match: 85 },
      { name: 'Analytics', match: 80 },
    ],
  },
  {
    matchScore: 85,
    matchPercentage: '85%',
    jobTitle: 'HR Specialist - International Talent',
    experience: {
      years: 6,
      summary: 'Global HR professional with 6 years of experience managing multinational talent acquisition and cross-cultural HR initiatives.',
      previousRoles: [
        'Senior HR Specialist at EuroTech (2021-Present)',
        'HR Manager at AsiaConnect (2019-2021)',
        'Talent Acquisition Lead at GlobalStaff (2017-2019)',
      ],
    },
    education: {
      degree: 'Master of Arts',
      field: 'International Human Resources',
      institution: 'London Business School',
    },
    strengths: [
      'Extensive international recruitment experience across 15+ countries',
      'Multilingual capabilities (English, Spanish, Mandarin)',
      'Strong cultural competency and diversity initiatives',
      'Experience with global ATS platforms',
      'Proven ability to build distributed teams',
    ],
    weaknesses: [
      'Limited knowledge of emerging AI recruitment tools',
      'May require training on specific company ATS',
    ],
    recommendations: [
      'Strong candidate for international expansion initiatives',
      'Schedule interview to discuss global strategy',
      'Consider for senior role with international portfolio',
      'Recommend for immediate interview',
    ],
    skills: [
      { name: 'Global Recruitment', match: 92 },
      { name: 'HR Management', match: 85 },
      { name: 'ATS Systems', match: 80 },
      { name: 'Team Leadership', match: 88 },
      { name: 'Analytics', match: 75 },
    ],
  },
  {
    matchScore: 78,
    matchPercentage: '78%',
    jobTitle: 'Mid-Level HR Manager',
    experience: {
      years: 5,
      summary: 'Dedicated HR professional with 5 years of experience in talent acquisition and employee relations at mid-sized tech startups.',
      previousRoles: [
        'HR Specialist at InnovateCo (2021-Present)',
        'Junior HR Manager at ConsultPro (2019-2021)',
        'HR Assistant at FinanceFirst (2018-2019)',
      ],
    },
    education: {
      degree: 'Bachelor of Science',
      field: 'Human Resources',
      institution: 'State University',
    },
    strengths: [
      'Solid recruitment and sourcing skills',
      'Strong team collaboration abilities',
      'Quick learner with technology adoption',
      'Experience with multiple HR platforms',
      'Good understanding of recruitment metrics',
    ],
    weaknesses: [
      'Limited experience with AI-driven tools',
      'Could develop stronger strategic planning skills',
      'Less experience with large-scale recruitment projects',
    ],
    recommendations: [
      'Good fit for the role with some training needed',
      'Consider for interview with focus on learning agility',
      'Provide technical training on AI tools during onboarding',
      'Follow up in 1-2 weeks',
    ],
    skills: [
      { name: 'Recruitment', match: 82 },
      { name: 'HR Management', match: 75 },
      { name: 'ATS Systems', match: 70 },
      { name: 'Team Leadership', match: 72 },
      { name: 'Analytics', match: 65 },
    ],
  },
  {
    matchScore: 88,
    matchPercentage: '88%',
    jobTitle: 'Recruitment Operations Manager',
    experience: {
      years: 7,
      summary: 'Data-driven recruitment professional with 7 years in recruitment operations, process optimization, and recruitment analytics.',
      previousRoles: [
        'Recruitment Operations Manager at DataHire (2020-Present)',
        'Recruitment Coordinator at HireFlow (2018-2020)',
        'Talent Operations Specialist at RecruitTech (2016-2018)',
      ],
    },
    education: {
      degree: 'Bachelor of Science',
      field: 'Business Analytics',
      institution: 'Technical University',
    },
    strengths: [
      'Expert in recruitment metrics and reporting',
      'Strong data analysis and visualization skills',
      'Experience with recruitment automation and workflows',
      'Process improvement and optimization mindset',
      'Comfortable with technical tools and dashboards',
    ],
    weaknesses: [
      'Limited experience with direct candidate interaction',
      'Could improve soft skills in relationship building',
    ],
    recommendations: [
      'Excellent fit for operations and analytics focus',
      'Consider pairing with recruiting specialist',
      'Schedule technical interview on analytics capabilities',
      'Recommend for hiring process',
    ],
    skills: [
      { name: 'Analytics', match: 95 },
      { name: 'Recruitment Ops', match: 90 },
      { name: 'Data Management', match: 88 },
      { name: 'Process Optimization', match: 85 },
      { name: 'Recruitment', match: 75 },
    ],
  },
  {
    matchScore: 72,
    matchPercentage: '72%',
    jobTitle: 'HR Business Partner',
    experience: {
      years: 4,
      summary: 'HR generalist with 4 years of experience in employee relations, benefits administration, and strategic HR planning.',
      previousRoles: [
        'HR Business Partner at CorporatePro (2022-Present)',
        'HR Administrator at MidCorp (2020-2022)',
        'HR Assistant at StartupLife (2019-2020)',
      ],
    },
    education: {
      degree: 'Bachelor of Arts',
      field: 'Psychology',
      institution: 'State College',
    },
    strengths: [
      'Strong employee relations and engagement skills',
      'Good understanding of benefits and compensation',
      'Strategic thinking and business acumen',
      'Excellent interpersonal and communication skills',
    ],
    weaknesses: [
      'Limited recruitment experience',
      'No prior experience with ATS systems',
      'Minimal exposure to AI HR tools',
    ],
    recommendations: [
      'Could transition into recruitment with proper training',
      'Consider for HRBP role over recruiting focus',
      'Schedule orientation call to discuss transition',
      'Potential candidate with development plan',
    ],
    skills: [
      { name: 'Employee Relations', match: 85 },
      { name: 'HR Strategy', match: 78 },
      { name: 'Recruitment', match: 55 },
      { name: 'ATS Systems', match: 45 },
      { name: 'Analytics', match: 60 },
    ],
  },
  {
    matchScore: 82,
    matchPercentage: '82%',
    jobTitle: 'Senior Talent Acquisition Specialist',
    experience: {
      years: 6,
      summary: 'Specialized recruiter with 6 years of experience in technical recruiting, passive sourcing, and building candidate pipelines.',
      previousRoles: [
        'Senior Recruiter at TechTalent (2021-Present)',
        'Technical Recruiter at CodeStaff (2019-2021)',
        'Recruiter at TechSearch (2017-2019)',
      ],
    },
    education: {
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      institution: 'State University',
    },
    strengths: [
      'Deep technical background and industry knowledge',
      'Expert at passive candidate sourcing',
      'Strong LinkedIn and networking skills',
      'Proven ability to build talent pipelines',
      'Experience with recruitment marketing',
    ],
    weaknesses: [
      'Limited experience with full-cycle recruiting',
      'Less familiar with HR operations and analytics',
    ],
    recommendations: [
      'Excellent fit for technical talent acquisition',
      'Consider for specialized recruiting role',
      'Schedule discussion on sourcing strategies',
      'Strong recommendation for technical focus area',
    ],
    skills: [
      { name: 'Recruitment', match: 90 },
      { name: 'Technical Expertise', match: 92 },
      { name: 'Sourcing', match: 88 },
      { name: 'LinkedIn', match: 85 },
      { name: 'HR Systems', match: 70 },
    ],
  },
  {
    matchScore: 65,
    matchPercentage: '65%',
    jobTitle: 'Junior HR Coordinator - Entry Level',
    experience: {
      years: 2,
      summary: 'Early-career HR professional transitioning from administrative background with 2 years of hands-on HR experience.',
      previousRoles: [
        'HR Coordinator at RetailNet (2022-Present)',
        'Administrative Assistant at OfficeHub (2021-2022)',
      ],
    },
    education: {
      degree: 'Associate Degree',
      field: 'Business Administration',
      institution: 'Community College',
    },
    strengths: [
      'Strong organizational and multitasking abilities',
      'Quick to learn new HR systems',
      'Reliable and detail-oriented',
      'Good customer service orientation',
      'Enthusiastic about HR career growth',
    ],
    weaknesses: [
      'Limited recruitment experience',
      'No prior experience with ATS or AI tools',
      'Limited experience with complex HR projects',
      'May require extensive training',
    ],
    recommendations: [
      'Consider for junior coordinator role with mentoring',
      'Recommend for structured training program',
      'Schedule informal chat about HR career goals',
      'Keep for future growth opportunities',
    ],
    skills: [
      { name: 'Administration', match: 80 },
      { name: 'HR Basics', match: 65 },
      { name: 'Recruitment', match: 45 },
      { name: 'ATS Systems', match: 40 },
      { name: 'Analytics', match: 50 },
    ],
  },
  {
    matchScore: 91,
    matchPercentage: '91%',
    jobTitle: 'Principal Talent Strategist',
    experience: {
      years: 12,
      summary: 'Strategic HR leader with 12 years of progressive experience building recruiting functions and implementing talent strategies at scale.',
      previousRoles: [
        'VP of Talent at EnterpriseFlow (2021-Present)',
        'Director of Recruiting at GrowthCorp (2018-2021)',
        'Manager, Talent Acquisition at ScaleTech (2015-2018)',
        'Recruiter at StartUpSpot (2012-2015)',
      ],
    },
    education: {
      degree: 'Master of Business Administration',
      field: 'Organizational Leadership',
      institution: 'Executive Business School',
    },
    strengths: [
      'Strategic vision and execution at enterprise scale',
      'Built recruiting teams from scratch',
      'Strong P&L and budget management skills',
      'Experience implementing talent technology stacks',
      'Thought leader in recruitment strategy and innovation',
    ],
    weaknesses: [
      'May be overqualified for individual contributor role',
    ],
    recommendations: [
      'Excellent fit for leadership or strategy position',
      'Consider for VP/Director level opportunities',
      'Schedule executive-level discussion',
      'Top priority - recommend for senior interview',
    ],
    skills: [
      { name: 'Recruitment Strategy', match: 98 },
      { name: 'Team Leadership', match: 95 },
      { name: 'HR Systems', match: 90 },
      { name: 'Budget Management', match: 92 },
      { name: 'Analytics', match: 88 },
    ],
  },
  {
    matchScore: 75,
    matchPercentage: '75%',
    jobTitle: 'Contingent Workforce Manager',
    experience: {
      years: 5,
      summary: 'Staffing professional with 5 years of experience managing contract workers, freelancers, and temporary workforce programs.',
      previousRoles: [
        'Contingent Workforce Specialist at StaffFlow (2021-Present)',
        'Staffing Coordinator at TempWorks (2019-2021)',
        'Recruitment Coordinator at FlexStaff (2018-2019)',
      ],
    },
    education: {
      degree: 'Bachelor of Science',
      field: 'Business Management',
      institution: 'University',
    },
    strengths: [
      'Deep knowledge of staffing and contingent workforce',
      'Strong vendor management and negotiation skills',
      'Experience with multiple staffing platforms',
      'Good project and budget management',
      'Familiarity with compliance and labor laws',
    ],
    weaknesses: [
      'Limited exposure to permanent hiring processes',
      'May need training on full-cycle recruitment',
    ],
    recommendations: [
      'Good fit for contingent workforce management',
      'Consider for specialized staffing role',
      'Schedule interview to discuss staffing strategy',
      'Recommend for contingent workforce focus',
    ],
    skills: [
      { name: 'Staffing', match: 88 },
      { name: 'Vendor Management', match: 85 },
      { name: 'Recruitment', match: 70 },
      { name: 'Compliance', match: 80 },
      { name: 'Analytics', match: 68 },
    ],
  },
  {
    matchScore: 80,
    matchPercentage: '80%',
    jobTitle: 'Employer Branding & Recruiting Marketing Manager',
    experience: {
      years: 6,
      summary: 'Marketing-focused HR professional with 6 years in employer branding, recruitment marketing, and candidate experience optimization.',
      previousRoles: [
        'Employer Brand Manager at BrandTech (2021-Present)',
        'Recruitment Marketing Specialist at MktRecruit (2019-2021)',
        'Marketing Coordinator at TalentBrand (2017-2019)',
      ],
    },
    education: {
      degree: 'Bachelor of Business Administration',
      field: 'Marketing',
      institution: 'State University',
    },
    strengths: [
      'Strong marketing and content creation skills',
      'Expert in employer brand development',
      'Social media and digital recruiting proficiency',
      'Data-driven campaign optimization',
      'Creative and innovative thinking',
    ],
    weaknesses: [
      'Limited hands-on recruiting experience',
      'May need training on ATS systems',
    ],
    recommendations: [
      'Excellent fit for employer branding initiatives',
      'Consider for recruitment marketing role',
      'Schedule discussion on brand strategy',
      'Recommend for marketing-focused interview',
    ],
    skills: [
      { name: 'Employer Branding', match: 94 },
      { name: 'Marketing', match: 90 },
      { name: 'Content Creation', match: 88 },
      { name: 'Digital Recruiting', match: 85 },
      { name: 'Analytics', match: 80 },
    ],
  },
]

// Random selection function - picks one evaluation randomly
export const generateMockEvaluation = (): CVEvaluation => {
  return evaluations[Math.floor(Math.random() * evaluations.length)]
}

// Export all evaluations for admin/view purposes
export const mockCandidates: CVEvaluation[] = evaluations
