import { Card } from '@/components/ui/card';
import {
  Zap,
  Brain,
  BarChart3,
  Workflow,
  Shield,
  Users,
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'AI CV Analysis',
    description:
      'Intelligent parsing and analysis of resumes with skill extraction, experience verification, and cultural fit assessment.',
  },
  {
    icon: Zap,
    title: 'Instant Ranking',
    description:
      'Automatically rank and score candidates based on job requirements. Get the best matches first.',
  },
  {
    icon: BarChart3,
    title: 'Smart Filtering',
    description:
      'Filter by skills, experience, education, salary expectations, and 50+ custom criteria.',
  },
  {
    icon: Workflow,
    title: 'Interview Pipeline',
    description:
      'Manage the entire interview process with automated scheduling and video interview support.',
  },
  {
    icon: Shield,
    title: 'Bias Detection',
    description:
      'Eliminate unconscious bias with objective, AI-driven evaluation of candidates.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    description:
      'Share feedback, notes, and ratings with your team in real-time. Make better decisions together.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Powerful Features
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Everything you need to streamline your recruitment process and hire the best talent.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:border-primary/50 hover:bg-card/80 transition-all duration-300 group cursor-pointer"
              >
                <div className="flex flex-col h-full">
                  <div className="mb-4 p-3 bg-primary/10 rounded-lg w-fit group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/70 flex-grow">
                    {feature.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
