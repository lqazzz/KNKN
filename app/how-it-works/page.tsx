import type { Metadata } from 'next';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { CheckCircle, Zap, BarChart3 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'How It Works - RecruiterAI',
  description:
    'Learn how RecruiterAI uses AI to analyze CVs, rank candidates, and streamline your hiring process.',
};

const detailedSteps = [
  {
    number: 1,
    title: 'Define Your Ideal Candidate',
    description:
      'Create a detailed job profile with required skills, experience level, education, and cultural fit criteria.',
    icon: BarChart3,
  },
  {
    number: 2,
    title: 'Upload Resumes in Bulk',
    description:
      'Upload 10, 100, or 1000+ CVs at once. Our system handles any volume instantly.',
    icon: Zap,
  },
  {
    number: 3,
    title: 'AI Analysis & Extraction',
    description:
      'Our advanced AI reads each CV, extracts key information, and analyzes qualifications in seconds.',
    icon: CheckCircle,
  },
  {
    number: 4,
    title: 'Automatic Ranking',
    description:
      'Candidates are ranked based on job match, with scores for skills, experience, and cultural fit.',
    icon: BarChart3,
  },
  {
    number: 5,
    title: 'Review & Filter',
    description:
      'Review top candidates with detailed profiles. Filter further by any criteria you set.',
    icon: CheckCircle,
  },
  {
    number: 6,
    title: 'Interview & Decide',
    description:
      'Schedule interviews with one click. Collaborate with your team on final hiring decisions.',
    icon: Zap,
  },
];

export default function HowItWorks() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        {/* Hero */}
        <section className="px-4 mb-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              How RecruiterAI Works
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              From CV upload to offer in 4 hours. No manual screening, no bias, no wasted time.
            </p>
          </div>
        </section>

        {/* Detailed Process */}
        <section className="px-4 mb-20">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {detailedSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <Card
                    key={step.number}
                    className="p-6 bg-card border-border hover:border-primary/50 transition-all"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                        <span className="font-bold text-primary">{step.number}</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-foreground mb-2">
                          {step.title}
                        </h3>
                        <p className="text-foreground/70">{step.description}</p>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="px-4 py-20 bg-card mb-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Why RecruiterAI?
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-primary">Speed</h3>
                <p className="text-foreground/70">
                  What takes your team weeks to screen manually, RecruiterAI does in minutes.
                  Instantly rank 1000+ candidates and focus on the top 5%.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">Process CVs in seconds</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">Auto-rank top candidates</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">Schedule interviews instantly</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-accent">Accuracy</h3>
                <p className="text-foreground/70">
                  Our AI doesn&apos;t miss skills or experience. Machine learning models are
                  trained on thousands of successful hires to predict job fit.
                </p>
                <ul className="space-y-2">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground/80">98% accuracy in skill matching</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground/80">Eliminate unconscious bias</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-foreground/80">Better quality hires</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl font-bold text-foreground">
              See It In Action
            </h2>
            <p className="text-lg text-foreground/70">
              Try RecruiterAI free for 14 days and see how much faster you can hire.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                size="lg"
              >
                <Link href="/sign-up">Start Free Trial</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-border hover:bg-muted text-foreground px-8"
                size="lg"
              >
                <Link href="#contact">Schedule Demo</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
