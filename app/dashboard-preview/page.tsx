import type { Metadata } from 'next';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import Link from 'next/link';
import { BarChart3, Users, Zap, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dashboard Preview - RecruiterAI',
  description:
    'See the RecruiterAI dashboard in action. Manage candidates, track applications, and hire better.',
};

const dashboardFeatures = [
  {
    icon: BarChart3,
    title: 'Analytics Dashboard',
    description:
      'Real-time metrics on hiring funnel, time-to-hire, cost-per-hire, and candidate quality scores.',
  },
  {
    icon: Users,
    title: 'Candidate Management',
    description:
      'View all candidates in one place with AI-generated profiles, ratings, and ranking positions.',
  },
  {
    icon: Zap,
    title: 'Bulk Operations',
    description:
      'Import CVs, create jobs, schedule interviews, and send bulk messages from the dashboard.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Tracking',
    description:
      'Track hiring metrics, team performance, and see which criteria lead to the best hires.',
  },
];

export default function DashboardPreview() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        {/* Hero */}
        <section className="px-4 mb-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Dashboard Preview
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              All your recruiting tools in one beautiful, intuitive interface.
            </p>
          </div>
        </section>

        {/* Mock Dashboard */}
        <section className="px-4 mb-20">
          <div className="max-w-6xl mx-auto">
            <Card className="bg-card border-border overflow-hidden">
              <div className="bg-gradient-to-b from-primary/10 to-card p-8 md:p-12">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-2xl font-bold text-foreground">
                        Dashboard
                      </h2>
                      <p className="text-foreground/60">
                        Last 30 days performance
                      </p>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90">
                      Download Report
                    </Button>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    {[
                      { label: 'Active Jobs', value: '12' },
                      { label: 'Total Candidates', value: '847' },
                      { label: 'Hired This Month', value: '23' },
                      { label: 'Avg. Time-to-Hire', value: '4.2 days' },
                    ].map((stat, index) => (
                      <Card key={index} className="bg-background border-border p-4">
                        <p className="text-foreground/60 text-sm mb-1">
                          {stat.label}
                        </p>
                        <p className="text-2xl font-bold text-foreground">
                          {stat.value}
                        </p>
                      </Card>
                    ))}
                  </div>

                  {/* Mock Candidate Table */}
                  <div className="mt-8">
                    <h3 className="text-lg font-semibold text-foreground mb-4">
                      Top Ranked Candidates - Senior Developer Role
                    </h3>
                    <div className="space-y-3">
                      {[
                        {
                          name: 'Sarah Chen',
                          score: 98,
                          skills: 'React, Node.js, PostgreSQL',
                        },
                        {
                          name: 'Michael Torres',
                          score: 94,
                          skills: 'Vue.js, Python, MongoDB',
                        },
                        {
                          name: 'Emma Rodriguez',
                          score: 91,
                          skills: 'Angular, Java, MySQL',
                        },
                        {
                          name: 'James Patel',
                          score: 87,
                          skills: 'React, Go, PostgreSQL',
                        },
                      ].map((candidate, index) => (
                        <Card
                          key={index}
                          className="bg-background border-border p-4 flex items-center justify-between"
                        >
                          <div className="flex-grow">
                            <p className="font-semibold text-foreground">
                              {candidate.name}
                            </p>
                            <p className="text-sm text-foreground/60">
                              {candidate.skills}
                            </p>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
                              <span className="text-lg font-bold text-primary-foreground">
                                {candidate.score}%
                              </span>
                            </div>
                            <Button
                              variant="outline"
                              className="border-border hover:bg-muted"
                            >
                              View Profile
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </section>

        {/* Features */}
        <section className="px-4 mb-20">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Dashboard Capabilities
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {dashboardFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="p-6 bg-card border-border">
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-foreground/70">{feature.description}</p>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Customization */}
        <section className="px-4 py-20 bg-card mb-20">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-8 text-center">
              Fully Customizable
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Adapt to Your Workflow
                </h3>
                <ul className="space-y-3">
                  {[
                    'Customize dashboard widgets',
                    'Create custom candidate fields',
                    'Build automated workflows',
                    'Set up email templates',
                    'Configure team permissions',
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-foreground/80"
                    >
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">
                  Integration Ready
                </h3>
                <ul className="space-y-3">
                  {[
                    'Zapier automation',
                    'Slack notifications',
                    'Calendar integrations',
                    'HRIS connectors',
                    'API access',
                  ].map((item, index) => (
                    <li
                      key={index}
                      className="flex items-center gap-2 text-foreground/80"
                    >
                      <div className="w-2 h-2 rounded-full bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-4xl font-bold text-foreground">
              Experience the Dashboard Yourself
            </h2>
            <p className="text-lg text-foreground/70">
              Sign up for a free trial and explore all dashboard features with real data.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8"
                size="lg"
              >
                <Link href="/sign-up">Get Started</Link>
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
