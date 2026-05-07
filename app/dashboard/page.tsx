'use client';

import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { DashboardLayout } from '@/components/DashboardLayout';
import { KPICards } from '@/components/KPICards';
import { Button } from '@/components/ui/button';
import { mockDashboardStats, mockChartData, mockPipelineData } from '@/lib/dashboard-mock-data';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function DashboardPage() {
  const { user } = useAuth();

  const metrics = [
    { label: 'Total Applications', value: mockDashboardStats.totalApplications, change: 12, trend: 'up' as const },
    { label: 'Passed Screening', value: mockDashboardStats.passedScreening, change: 8, trend: 'up' as const },
    { label: 'Avg Time to Hire', value: `${mockDashboardStats.averageTimeToHire} days`, change: 5, trend: 'down' as const },
    { label: 'Cost per Hire', value: `$${mockDashboardStats.costPerHire}`, change: 2, trend: 'stable' as const },
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#06b6d4', '#ec4899', '#f59e0b', '#ef4444'];

  return (
    <ProtectedRoute>
      <DashboardLayout activeTab="overview">
        <div className="space-y-8">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/30 rounded-lg p-8">
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, {user?.name}!</h1>
            <p className="text-foreground/70 mb-6">Here&apos;s a summary of your recruitment activity and key metrics</p>
            <div className="flex gap-3">
              <Button asChild>
                <Link href="/apply">New Application</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/dashboard/candidates">View All Candidates</Link>
              </Button>
            </div>
          </div>

          <KPICards metrics={metrics} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-card border border-border rounded-lg p-6">
              <h2 className="text-foreground font-medium mb-6">Application Trend</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={mockChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="name" stroke="rgba(255,255,255,0.6)" />
                  <YAxis stroke="rgba(255,255,255,0.6)" />
                  <Tooltip contentStyle={{ backgroundColor: '#13111c', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <Legend />
                  <Line type="monotone" dataKey="applications" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
                  <Line type="monotone" dataKey="hired" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="text-foreground font-medium mb-6">Pipeline Distribution</h2>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie data={mockPipelineData} cx="50%" cy="50%" labelLine={false} label={({ percentage }) => `${percentage}%`} outerRadius={80} fill="#8884d8" dataKey="percentage">
                    {mockPipelineData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-foreground font-medium mb-6">Recruitment Pipeline</h2>
            <div className="space-y-4">
              {mockPipelineData.map((stage) => (
                <div key={stage.stage} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-foreground/80 capitalize">{stage.stage}</span>
                    <span className="text-foreground font-medium">{stage.count} candidates</span>
                  </div>
                  <div className="w-full bg-input rounded-full h-2 overflow-hidden">
                    <div className="bg-gradient-to-r from-primary to-accent h-full transition-all" style={{ width: `${stage.percentage}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-foreground font-medium">Recent Candidates</h2>
              <Button variant="outline" asChild size="sm">
                <Link href="/dashboard/candidates">View All</Link>
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Name</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Position</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Score</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-foreground/70">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'John Doe', position: 'Senior Engineer', score: 92, status: 'Passed Screening' },
                    { name: 'Jane Smith', position: 'Full Stack Dev', score: 78, status: 'Assessment' },
                    { name: 'Mike Johnson', position: 'DevOps', score: 88, status: 'Interview' },
                  ].map((candidate) => (
                    <tr key={candidate.name} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-3 px-4 text-sm text-foreground">{candidate.name}</td>
                      <td className="py-3 px-4 text-sm text-foreground/70">{candidate.position}</td>
                      <td className="py-3 px-4 text-sm"><span className="text-primary font-medium">{candidate.score}%</span></td>
                      <td className="py-3 px-4 text-sm"><span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary">{candidate.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </DashboardLayout>
    </ProtectedRoute>
  );
}
