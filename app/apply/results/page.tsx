'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ProgressBar } from '@/components/ProgressBar';
import { mockAssessmentResults } from '@/lib/dashboard-mock-data';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function ResultsPage() {
  const router = useRouter();
  const result = mockAssessmentResults[0];

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <ProgressBar
            current={100}
            stages={[
              { label: 'Upload CV', value: 0 },
              { label: 'Screening', value: 25 },
              { label: 'Assessment', value: 50 },
              { label: 'Results', value: 100 },
            ]}
          />

          <div className="my-12">
            <h1 className="text-3xl font-bold text-foreground mb-2">Assessment Complete!</h1>
            <p className="text-foreground/70">
              Thank you for completing your assessment. Here are your results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="text-foreground/70 text-sm mb-2">Overall Score</p>
              <p className="text-4xl font-bold text-primary">{result.score}%</p>
              <p className="text-foreground/70 text-sm mt-2">{result.correctAnswers} / {result.totalQuestions} Correct</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="text-foreground/70 text-sm mb-2">Time Spent</p>
              <p className="text-4xl font-bold text-accent">{result.timeSpent} min</p>
              <p className="text-foreground/70 text-sm mt-2">Average: 3-5 min/question</p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <p className="text-foreground/70 text-sm mb-2">Performance</p>
              <p className="text-2xl font-bold text-primary/80">Excellent</p>
              <p className="text-foreground/70 text-sm mt-2">Top 15% of candidates</p>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <h2 className="text-foreground font-medium mb-6">Score by Category</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={result.categoryScores}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis dataKey="category" stroke="rgba(255,255,255,0.6)" />
                <YAxis stroke="rgba(255,255,255,0.6)" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#13111c', border: '1px solid rgba(255,255,255,0.1)' }}
                  labelStyle={{ color: '#fff' }}
                />
                <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-primary/10 border border-primary/20 rounded-lg p-6 mb-8">
            <h2 className="text-foreground font-medium mb-3">What&apos;s Next?</h2>
            <p className="text-foreground/80 mb-4">
              Your results have been submitted successfully. Our HR team will review your assessment and screening results. If you&apos;re a good fit, we&apos;ll schedule an interview within 24-48 hours.
            </p>
            <p className="text-sm text-foreground/70">
              Keep an eye on your email for updates. You can also check your application status anytime.
            </p>
          </div>

          <div className="flex gap-3">
            <Button variant="outline" onClick={() => router.push('/')}>
              Return Home
            </Button>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Check Application Status
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
