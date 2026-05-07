'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { generateMockEvaluation, CVEvaluation } from '@/lib/mock-evaluations'

export default function DemoPage() {
  const [evaluation, setEvaluation] = useState<CVEvaluation | null>(null)
  const [fileName, setFileName] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0])
    }
  }

  const processFile = async (file: File) => {
    setFileName(file.name)
    setIsLoading(true)

    // Simulate API processing
    setTimeout(() => {
      const mockResult = generateMockEvaluation()
      setEvaluation(mockResult)
      setIsLoading(false)
    }, 1500)
  }

  const handleReset = () => {
    setEvaluation(null)
    setFileName(null)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navigation />

      <main className="flex-1 py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">
              Try RecruiterAI <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Free</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Upload a CV to see how our AI evaluates candidates instantly
            </p>
          </div>

          {!evaluation ? (
            <div className="bg-card border border-border rounded-lg p-8 shadow-lg max-w-2xl mx-auto">
              <div
                className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
                  dragActive
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  id="cv-upload"
                  className="hidden"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.txt"
                />

                <label
                  htmlFor="cv-upload"
                  className="cursor-pointer block"
                >
                  <div className="mb-4">
                    <svg
                      className="w-12 h-12 mx-auto text-primary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Drag and drop your CV here
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    or click to select a file
                  </p>

                  <Button className="bg-primary hover:bg-primary/90">
                    Choose File
                  </Button>

                  <p className="text-xs text-muted-foreground mt-4">
                    Supported formats: PDF, DOC, DOCX, TXT
                  </p>
                </label>
              </div>

              <div className="mt-8 pt-8 border-t border-border">
                <h3 className="font-semibold text-foreground mb-4">What you&apos;ll see:</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>AI-powered match score (0-100) against the job position</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Detailed skills analysis and match percentages</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Experience and education summary</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>Identified strengths and areas for improvement</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-primary font-bold">✓</span>
                    <span>HR recommendations and next steps</span>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-foreground">Evaluation Results</h2>
                <Button onClick={handleReset} variant="outline">
                  Upload Another CV
                </Button>
              </div>

              {fileName && (
                <div className="bg-primary/10 border border-primary/50 rounded-lg p-4">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold">File analyzed:</span> {fileName}
                  </p>
                </div>
              )}

              {/* Match Score */}
              <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
                <h3 className="text-xl font-bold text-foreground mb-6">Overall Match Score</h3>
                <div className="flex items-end gap-8">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-6xl font-bold text-primary">{evaluation.matchScore}</span>
                      <span className="text-2xl text-muted-foreground">/100</span>
                    </div>
                    <p className="text-muted-foreground mt-2">Match percentage: {evaluation.matchPercentage}</p>
                  </div>
                  <div className="flex-1">
                    <div className="w-full bg-secondary/20 rounded-full h-4 overflow-hidden">
                      <div
                        className="bg-gradient-to-r from-primary to-accent h-full transition-all"
                        style={{ width: `${evaluation.matchScore}%` }}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground mt-3">
                      {evaluation.matchScore >= 80
                        ? 'Excellent fit for the role'
                        : evaluation.matchScore >= 60
                          ? 'Good potential, some training needed'
                          : 'Consider for junior or different roles'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Skills Match */}
              <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
                <h3 className="text-xl font-bold text-foreground mb-6">Skills Analysis</h3>
                <div className="space-y-4">
                  {evaluation.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-foreground font-medium">{skill.name}</span>
                        <span className="text-primary font-bold">{skill.match}%</span>
                      </div>
                      <div className="w-full bg-secondary/20 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-primary to-accent h-full"
                          style={{ width: `${skill.match}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience & Education */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
                  <h3 className="text-lg font-bold text-foreground mb-4">Experience</h3>
                  <p className="text-muted-foreground mb-4">{evaluation.experience.summary}</p>
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground">Previous Roles:</p>
                    <ul className="space-y-1">
                      {evaluation.experience.previousRoles.map((role, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground">
                          • {role}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
                  <h3 className="text-lg font-bold text-foreground mb-4">Education</h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">Degree</p>
                      <p className="text-muted-foreground">{evaluation.education.degree}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Field of Study</p>
                      <p className="text-muted-foreground">{evaluation.education.field}</p>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Institution</p>
                      <p className="text-muted-foreground">{evaluation.education.institution}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Strengths & Weaknesses */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="text-green-500">✓</span> Strengths
                  </h3>
                  <ul className="space-y-2">
                    {evaluation.strengths.map((strength, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-card border border-border rounded-lg p-8 shadow-lg">
                  <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                    <span className="text-yellow-500">!</span> Areas to Improve
                  </h3>
                  <ul className="space-y-2">
                    {evaluation.weaknesses.map((weakness, idx) => (
                      <li key={idx} className="text-sm text-muted-foreground flex gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{weakness}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-lg p-8 shadow-lg">
                <h3 className="text-xl font-bold text-foreground mb-6">Next Steps & Recommendations</h3>
                <ul className="space-y-3">
                  {evaluation.recommendations.map((rec, idx) => (
                    <li key={idx} className="flex gap-3">
                      <span className="text-primary font-bold mt-1">{idx + 1}.</span>
                      <span className="text-foreground">{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <div className="bg-card border border-border rounded-lg p-8 text-center">
                <h3 className="text-xl font-bold text-foreground mb-4">
                  Ready to transform your recruitment?
                </h3>
                <p className="text-muted-foreground mb-6">
                  Create an account to save evaluations, manage candidates, and unlock advanced features.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-primary hover:bg-primary/90" onClick={() => window.location.href = '/register'}>
                    Start Free Trial
                  </Button>
                  <Button variant="outline" onClick={() => window.location.href = '/pricing'}>
                    View Pricing
                  </Button>
                </div>
              </div>
            </div>
          )}

          {isLoading && (
            <div className="fixed inset-0 bg-black/50 flex items-center justify-center rounded-lg">
              <div className="bg-card p-8 rounded-lg">
                <p className="text-foreground font-semibold text-center">
                  Analyzing CV...
                </p>
                <div className="mt-4 flex justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}
