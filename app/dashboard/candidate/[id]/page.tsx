'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { mockCandidates } from '@/lib/mock-evaluations'
import { BookOpen, Award, Brain } from 'lucide-react'

export default function CandidateDetailsPage() {
  const params = useParams()
  const candidateId = parseInt(params.id as string)

  const candidate = mockCandidates[candidateId] || mockCandidates[0]
  
  // Mock test and interview scores
  const testScore = candidateId === 0 ? 88 : candidateId === 1 ? 92 : candidateId === 2 ? 75 : 85
  const interviewScore = candidateId === 0 ? 82 : candidateId === 1 ? 95 : candidateId === 2 ? null : 78
  const hrInterviewer = candidateId === 0 ? 'Alice Johnson' : candidateId === 1 ? 'Bob Smith' : candidateId === 2 ? 'Charlie Davis' : 'Pending'

  return (
    <ProtectedRoute>
      <DashboardLayout activeTab="candidates">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Candidate #{candidateId + 1}</h1>
              <p className="text-muted-foreground">{candidate.jobTitle}</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/dashboard/candidates">Back to List</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Score Cards Row */}
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-foreground">Match Score</h3>
                    <Award className="w-5 h-5 text-primary" />
                  </div>
                  <p className="text-3xl font-bold text-primary">{candidate.matchScore}</p>
                  <p className="text-xs text-foreground/50 mt-1">/100</p>
                </div>
                
                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-foreground">Test Score</h3>
                    <Brain className="w-5 h-5 text-accent" />
                  </div>
                  <p className="text-3xl font-bold text-accent">{testScore}</p>
                  <p className="text-xs text-foreground/50 mt-1">/100</p>
                </div>

                <div className="bg-card border border-border rounded-lg p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-semibold text-foreground">Interview</h3>
                    <BookOpen className="w-5 h-5 text-blue-400" />
                  </div>
                  <p className="text-3xl font-bold text-blue-400">{interviewScore ?? 'N/A'}</p>
                  <p className="text-xs text-foreground/50 mt-1">/100</p>
                </div>
              </div>

              {/* HR Interviewer & Requirements */}
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-sm font-semibold text-foreground/70 uppercase mb-2">HR Interviewer</h3>
                    <p className="text-lg font-semibold text-foreground">{hrInterviewer}</p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground/70 uppercase mb-2">Position Requirements</h3>
                    <div className="space-y-1">
                      <p className="text-sm text-foreground">Min Experience: 3 years</p>
                      <p className="text-sm text-foreground">Age Range: 25-40</p>
                      <p className="text-sm text-foreground">Location: Remote/On-site</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Match Score Card */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h2 className="text-2xl font-bold text-foreground mb-6">Overall Assessment</h2>
                <div className="flex items-center gap-8">
                  <div>
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="text-5xl font-bold text-primary">
                        {candidate.matchScore}
                      </span>
                      <span className="text-2xl text-muted-foreground">/100</span>
                    </div>
                    <p className="text-muted-foreground">Match Score</p>
                  </div>
                  <div className="flex-1">
                    <div className="w-full bg-secondary/20 rounded-full h-6 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-full transition-all"
                        style={{ width: `${candidate.matchScore}%` }}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      {candidate.matchScore >= 80
                        ? 'Excellent fit - recommend interview'
                        : candidate.matchScore >= 60
                          ? 'Good potential - schedule interview'
                          : 'Consider for alternative roles'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills Analysis */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-xl font-bold text-foreground mb-6">Skills Breakdown</h3>
                <div className="space-y-4">
                  {candidate.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-foreground font-medium">{skill.name}</span>
                        <span className="text-primary font-bold">{skill.match}%</span>
                      </div>
                      <div className="w-full bg-secondary/20 rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-primary to-accent h-full"
                          style={{ width: `${skill.match}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-xl font-bold text-foreground mb-4">Experience</h3>
                <p className="text-muted-foreground mb-4">{candidate.experience.summary}</p>
                <div className="bg-secondary/5 border border-border rounded p-4">
                  <p className="text-sm font-semibold text-foreground mb-3">Previous Roles:</p>
                  <ul className="space-y-2">
                    {candidate.experience.previousRoles.map((role, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary">•</span>
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Strengths */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-green-500">✓</span> Strengths
                </h3>
                <ul className="space-y-3">
                  {candidate.strengths.map((strength, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 pb-3 border-b border-border last:border-0 last:pb-0"
                    >
                      <span className="text-primary mt-1">•</span>
                      <span className="text-foreground">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Weaknesses */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                  <span className="text-yellow-500">!</span> Areas for Improvement
                </h3>
                <ul className="space-y-3">
                  {candidate.weaknesses.map((weakness, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 pb-3 border-b border-border last:border-0 last:pb-0"
                    >
                      <span className="text-primary mt-1">•</span>
                      <span className="text-foreground">{weakness}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column - Side Info */}
            <div className="space-y-6">
              {/* Education */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-lg font-bold text-foreground mb-4">Education</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase">Degree</p>
                    <p className="text-foreground mt-1">{candidate.education.degree}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase">
                      Field of Study
                    </p>
                    <p className="text-foreground mt-1">{candidate.education.field}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase">
                      Institution
                    </p>
                    <p className="text-foreground mt-1">{candidate.education.institution}</p>
                  </div>
                </div>
              </div>

              {/* Experience Summary */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-lg font-bold text-foreground mb-4">Career Summary</h3>
                <div className="space-y-3">
                  <div>
                    <p className="text-2xl font-bold text-primary">
                      {candidate.experience.years}
                    </p>
                    <p className="text-sm text-muted-foreground">Years of Experience</p>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-accent">
                      {candidate.experience.previousRoles.length}
                    </p>
                    <p className="text-sm text-muted-foreground">Previous Roles</p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="bg-card border border-border rounded-lg p-8">
                <h3 className="text-lg font-bold text-foreground mb-4">Actions</h3>
                <div className="space-y-3">
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    Schedule Interview
                  </Button>
                  <Button variant="outline" className="w-full">
                    Add to Pipeline
                  </Button>
                  <Button variant="outline" className="w-full">
                    Send Offer Letter
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Recommendations */}
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-lg p-8">
            <h3 className="text-xl font-bold text-foreground mb-6">HR Recommendations</h3>
            <ul className="space-y-3">
              {candidate.recommendations.map((rec, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="text-primary font-bold flex-shrink-0">{idx + 1}.</span>
                  <span className="text-foreground">{rec}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
