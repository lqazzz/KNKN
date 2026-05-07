'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { InterviewCalendar } from '@/components/InterviewCalendar';
import { Button } from '@/components/ui/button';
import { mockInterviews } from '@/lib/dashboard-mock-data';
import { Calendar, Plus, Mail, CheckCircle } from 'lucide-react';

export default function InterviewsPage() {
  const { user } = useAuth();

  const upcomingInterviews = mockInterviews
    .filter((i) => i.status === 'scheduled')
    .sort((a, b) => a.scheduledDate.getTime() - b.scheduledDate.getTime());

  const completedInterviews = mockInterviews.filter((i) => i.status === 'completed');

  return (
    <ProtectedRoute>
      <DashboardLayout activeTab="interviews">
        <div className="space-y-8">
          {/* Header */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-3xl font-bold text-foreground">Interview Management</h1>
              <Button asChild>
                <Link href="/dashboard/candidates">
                  <Plus className="w-4 h-4 mr-2" />
                  Schedule Interview
                </Link>
              </Button>
            </div>
            <p className="text-foreground/70">Manage interview schedules and candidate meetings</p>
          </div>

          {/* Interview Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm mb-2">Upcoming Interviews</p>
                  <p className="text-3xl font-bold text-foreground">{upcomingInterviews.length}</p>
                </div>
                <Calendar className="w-10 h-10 text-primary opacity-20" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm mb-2">Completed</p>
                  <p className="text-3xl font-bold text-foreground">{completedInterviews.length}</p>
                </div>
                <CheckCircle className="w-10 h-10 text-primary opacity-20" />
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-foreground/70 text-sm mb-2">Total Scheduled</p>
                  <p className="text-3xl font-bold text-foreground">{mockInterviews.length}</p>
                </div>
                <Calendar className="w-10 h-10 text-accent opacity-20" />
              </div>
            </div>
          </div>

          {/* Calendar View */}
          <InterviewCalendar interviews={mockInterviews} />

          {/* Upcoming Interviews Table */}
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-xl font-semibold text-foreground mb-6">Next 10 Interviews</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Candidate</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Position</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Date & Time</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Interviewer</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Duration</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {upcomingInterviews.slice(0, 10).map((interview) => (
                    <tr key={interview.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4 text-sm">
                        <Link href={`/dashboard/candidate/${interview.candidateId}`} className="text-primary hover:underline">
                          {interview.candidateName}
                        </Link>
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground/70">{interview.jobPosition}</td>
                      <td className="py-3 px-4 text-sm text-foreground">
                        <div>
                          {interview.scheduledDate.toLocaleDateString()}
                        </div>
                        <div className="text-foreground/70 text-xs">
                          {interview.scheduledDate.toLocaleTimeString('en-US', {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-foreground/70">{interview.interviewers[0]}</td>
                      <td className="py-3 px-4 text-sm text-foreground">{interview.duration} min</td>
                      <td className="py-3 px-4 text-sm space-x-2 flex">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(interview.meetingLink || '#')}
                        >
                          Join
                        </Button>
                        <Button size="sm" variant="ghost">
                          Reschedule
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => alert(`Reminder sent to ${interview.interviewerEmail}`)}
                        >
                          Send Reminder
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Completed Interviews */}
          {completedInterviews.length > 0 && (
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-xl font-semibold text-foreground mb-6">Completed Interviews</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Candidate</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Position</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Date</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Feedback Score</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Feedback</th>
                    </tr>
                  </thead>
                  <tbody>
                    {completedInterviews.map((interview) => (
                      <tr key={interview.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 text-sm text-primary">{interview.candidateName}</td>
                        <td className="py-3 px-4 text-sm text-foreground/70">{interview.jobPosition}</td>
                        <td className="py-3 px-4 text-sm text-foreground">
                          {interview.scheduledDate.toLocaleDateString()}
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                            {interview.feedbackScore || 0}/100
                          </span>
                        </td>
                        <td className="py-3 px-4 text-sm text-foreground/70">{interview.feedback || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
