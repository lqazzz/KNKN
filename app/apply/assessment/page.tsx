'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { ProgressBar } from '@/components/ProgressBar';
import { AssessmentTest } from '@/components/AssessmentTest';
import { mockAssessmentQuestions } from '@/lib/dashboard-mock-data';

export default function AssessmentPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleComplete = async (answers: Array<{ questionId: string; answer: string }>) => {
    setIsLoading(true);
    // Simulate submission delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Store assessment results
    sessionStorage.setItem(
      'assessmentAnswers',
      JSON.stringify(answers)
    );

    router.push('/apply/results');
  };

  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-20 pb-20">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <ProgressBar
            current={50}
            stages={[
              { label: 'Upload CV', value: 0 },
              { label: 'Screening', value: 25 },
              { label: 'Assessment', value: 50 },
              { label: 'Results', value: 75 },
            ]}
          />

          <div className="my-12">
            <h1 className="text-3xl font-bold text-foreground mb-2">Technical Assessment</h1>
            <p className="text-foreground/70">
              Answer these questions to demonstrate your skills. You have 30 minutes.
            </p>
          </div>

          <AssessmentTest
            questions={mockAssessmentQuestions}
            onComplete={handleComplete}
            isLoading={isLoading}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
