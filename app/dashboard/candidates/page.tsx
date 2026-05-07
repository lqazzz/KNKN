'use client'

import Link from 'next/link'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { DashboardLayout } from '@/components/DashboardLayout'
import { Button } from '@/components/ui/button'
import { mockCandidates } from '@/lib/mock-evaluations'
import { useState } from 'react'
import { ArrowUpDown } from 'lucide-react'

export default function CandidatesPage() {
  const [filterScore, setFilterScore] = useState<number | null>(null)
  const [sortBy, setSortBy] = useState<'score' | 'name'>('score')
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc')

  let filteredCandidates = filterScore
    ? mockCandidates.filter((c) => c.matchScore >= filterScore)
    : mockCandidates

  // Sort candidates
  filteredCandidates = [...filteredCandidates].sort((a, b) => {
    if (sortBy === 'score') {
      return sortOrder === 'desc' ? b.matchScore - a.matchScore : a.matchScore - b.matchScore
    }
    return sortOrder === 'asc'
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name)
  })

  const toggleSort = (column: 'score' | 'name') => {
    if (sortBy === column) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(column)
      setSortOrder('desc')
    }
  }

  return (
    <ProtectedRoute>
      <DashboardLayout activeTab="candidates">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">All Candidates</h1>
            <p className="text-muted-foreground">
              Total: {filteredCandidates.length} candidates
            </p>
          </div>

          {/* Filters */}
          <div className="bg-card border border-border rounded-lg p-4 flex flex-wrap gap-3">
            <Button
              variant={filterScore === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterScore(null)}
              className={filterScore === null ? 'bg-primary hover:bg-primary/90' : ''}
            >
              All
            </Button>
            <Button
              variant={filterScore === 80 ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterScore(80)}
              className={filterScore === 80 ? 'bg-primary hover:bg-primary/90' : ''}
            >
              High Match (80+)
            </Button>
            <Button
              variant={filterScore === 60 ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilterScore(60)}
              className={filterScore === 60 ? 'bg-primary hover:bg-primary/90' : ''}
            >
              Medium Match (60+)
            </Button>
          </div>

          {/* Candidates Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-secondary/5">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Candidate
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Experience
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground cursor-pointer hover:text-primary"
                      onClick={() => toggleSort('score')}>
                      <div className="flex items-center gap-2">
                        Match Score
                        <ArrowUpDown className="w-4 h-4" />
                      </div>
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      HR Interviewer
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right text-sm font-semibold text-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredCandidates.map((candidate, idx) => (
                    <tr key={idx} className="hover:bg-secondary/5 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-semibold text-foreground">{candidate.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {candidate.education.degree}
                          </p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-foreground">{candidate.experience} years</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-16 bg-secondary/20 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-primary to-accent h-full rounded-full"
                              style={{ width: `${candidate.matchScore}%` }}
                            />
                          </div>
                          <span className="font-semibold text-foreground">
                            {candidate.matchScore}%
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-foreground text-sm">
                          {candidate.email === 'john.doe@example.com' ? 'Alice Johnson' :
                           candidate.email === 'jane.smith@example.com' ? 'Bob Smith' :
                           candidate.email === 'mike.johnson@example.com' ? 'Charlie Davis' :
                           candidate.email === 'sarah.williams@example.com' ? 'Diana Prince' :
                           'Pending'}
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            candidate.matchScore >= 80
                              ? 'bg-green-500/10 text-green-400'
                              : candidate.matchScore >= 60
                                ? 'bg-yellow-500/10 text-yellow-400'
                                : 'bg-red-500/10 text-red-400'
                          }`}
                        >
                          {candidate.matchScore >= 80
                            ? 'Excellent'
                            : candidate.matchScore >= 60
                              ? 'Good'
                              : 'Review'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button variant="outline" size="sm" asChild>
                          <Link href={`/dashboard/candidate/${idx}`}>
                            View Details
                          </Link>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  )
}
