import type { Metadata } from 'next';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { Brain, Zap, BarChart3, Workflow, Shield, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Features - RecruiterAI',
  description:
    'Explore RecruiterAI powerful features: AI CV analysis, smart ranking, interview scheduling, and more.',
};

const featuresDetail = [
  {
    icon: Brain,
    title: 'AI CV Analysis',
    description:
      'Our proprietary AI reads and understands CVs the way humans do—extracting skills, experience, education, and work history with 99% accuracy.',
    benefits: [
      'Automatically extract 50+ data points from each CV',
      'Identify skill gaps and experience mismatch instantly',
      'Parse CVs in any format or language',
      'Verify certifications and education details',
    ],
  },
  {
    icon: Zap,
    title: 'Instant Ranking',
    description:
      'Intelligent scoring algorithm ranks candidates by job fit, culture alignment, and growth potential.',
    benefits: [
      'AI-powered ranking based on your job requirements',
      'Get the top 5% of candidates ranked first',
      'Customizable scoring weights',
      'Real-time re-ranking as you refine criteria',
    ],
  },
  {
    icon: BarChart3,
    title: 'Smart Filtering',
    description:
      'Filter candidates by any combination of 50+ criteria. Create complex queries without writing code.',
    benefits: [
      'Filter by skills, experience level, education',
      'Set salary expectations and location preferences',
      'Custom field filtering',
      'Save and reuse filter templates',
    ],
  },
  {
    icon: Workflow,
    title: 'Interview Pipeline',
    description:
      'Manage the entire hiring process from screening to offer. Schedule interviews, send assessments, and collaborate with your team.',
    benefits: [
      'One-click interview scheduling',
      'Automated email invitations',
      'Video interview integration',
      'Interview feedback collection',
    ],
  },
  {
    icon: Shield,
    title: 'Bias Detection',
    description:
      'Eliminate unconscious bias with objective, AI-driven evaluation. All candidates judged on merit alone.',
    benefits: [
      'Remove names and photos from evaluation',
      'Blind skill-based assessment',
      'Demographic parity reporting',
      'Fairness metrics dashboard',
    ],
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description:
      'Share candidate profiles, add notes, and make decisions together. Real-time updates for your entire team.',
    benefits: [
      'Shared candidate profiles with notes',
      'Real-time notifications',
      'Team voting and discussion threads',
      'Permission-based access control',
    ],
  },
];

export default function Features() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        {/* Hero */}
        <section className="px-4 mb-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Powerful Features for Modern Recruiting
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              Everything you need to automate candidate screening, rank talent, and make
              better hiring decisions.
            </p>
          </div>
        </section>

        {/* Features Grid */}
        <section className="px-4 mb-20">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {featuresDetail.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="space-y-6">
                    <div>
                      <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit">
                        <Icon className="w-8 h-8 text-primary" />
                      </div>
                      <h2 className="text-3xl font-bold text-foreground mb-2">
                        {feature.title}
                      </h2>
                      <p className="text-lg text-foreground/70">
                        {feature.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="font-semibold text-foreground mb-3">
                        Key Benefits
                      </h3>
                      <ul className="space-y-2">
                        {feature.benefits.map((benefit, benefitIndex) => (
                          <li
                            key={benefitIndex}
                            className="flex items-start gap-3 text-foreground/80"
                          >
                            <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="px-4 py-20 bg-card mb-20">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              RecruiterAI vs Traditional Methods
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th className="px-4 py-3 font-semibold text-foreground">
                      Capability
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      RecruiterAI
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      Manual Screening
                    </th>
                    <th className="px-4 py-3 font-semibold text-foreground">
                      Other ATS Tools
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    {
                      capability: 'Process 1000 CVs',
                      recruiterai: '5 minutes',
                      manual: '160 hours',
                      other: '2 hours',
                    },
                    {
                      capability: 'Skill Matching',
                      recruiterai: 'AI-Powered (99% accurate)',
                      manual: 'Subjective',
                      other: 'Keyword-based',
                    },
                    {
                      capability: 'Bias Detection',
                      recruiterai: 'Automatic',
                      manual: 'None',
                      other: 'None',
                    },
                    {
                      capability: 'Interview Scheduling',
                      recruiterai: 'Automated',
                      manual: 'Manual emails',
                      other: 'Basic integration',
                    },
                    {
                      capability: 'Candidate Ranking',
                      recruiterai: 'Intelligent scoring',
                      manual: 'Guesswork',
                      other: 'Fixed rules',
                    },
                    {
                      capability: 'Learning Capability',
                      recruiterai: 'Improves over time',
                      manual: 'No improvement',
                      other: 'Static',
                    },
                  ].map((row, index) => (
                    <tr
                      key={index}
                      className={`border-b border-border ${
                        index % 2 === 0 ? 'bg-background/50' : ''
                      }`}
                    >
                      <td className="px-4 py-3 font-semibold text-foreground">
                        {row.capability}
                      </td>
                      <td className="px-4 py-3 text-foreground/80">
                        <span className="inline-block px-2 py-1 bg-primary/10 text-primary rounded text-sm">
                          {row.recruiterai}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-foreground/60">
                        {row.manual}
                      </td>
                      <td className="px-4 py-3 text-foreground/60">
                        {row.other}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Use Cases */}
        <section className="px-4 mb-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Perfect For Every Scenario
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'High-Volume Recruiting',
                  description:
                    'Processing 500+ applications for a single role? Process them all in minutes with AI.',
                },
                {
                  title: 'Niche Skill Matching',
                  description:
                    'Finding candidates with rare skill combinations. RecruiterAI understands context.',
                },
                {
                  title: 'Global Hiring',
                  description:
                    'Evaluate candidates from around the world without language or format barriers.',
                },
                {
                  title: 'Startup Speed',
                  description:
                    'Build your initial team fast. AutomateCV screening and focus on top candidates.',
                },
                {
                  title: 'Enterprise Scale',
                  description:
                    'Standardize hiring across departments with consistent, bias-free evaluation.',
                },
                {
                  title: 'Diversity Goals',
                  description:
                    'Achieve fair hiring with objective skill assessment and bias detection.',
                },
              ].map((useCase, index) => (
                <Card key={index} className="p-6 bg-card border-border">
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {useCase.title}
                  </h3>
                  <p className="text-foreground/70">{useCase.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-foreground">
              Ready to Revolutionize Your Hiring?
            </h2>
            <p className="text-lg text-foreground/70">
              Start your free 14-day trial and experience all features firsthand.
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
                <Link href="/how-it-works">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
