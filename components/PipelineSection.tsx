import { Card } from '@/components/ui/card';

const steps = [
  {
    number: 1,
    title: 'Upload Job & CVs',
    description: 'Post your job requirements and upload candidate CVs in bulk.',
  },
  {
    number: 2,
    title: 'AI Analysis',
    description:
      'Our AI instantly analyzes each CV against job requirements and cultural fit.',
  },
  {
    number: 3,
    title: 'Smart Ranking',
    description:
      'Candidates are ranked automatically based on qualification score and match percentage.',
  },
  {
    number: 4,
    title: 'Interview & Hire',
    description:
      'Schedule interviews with top candidates and make your final hiring decision.',
  },
];

export function PipelineSection() {
  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Streamlined Hiring Process
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            4 simple steps from candidate discovery to offer. No manual screening needed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <Card className="p-6 bg-background border-border h-full">
                <div className="flex flex-col h-full">
                  <div className="mb-4 flex items-center justify-center w-12 h-12 rounded-full bg-primary/20 text-primary font-bold text-lg">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-foreground/70 text-sm flex-grow">
                    {step.description}
                  </p>
                </div>
              </Card>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/3 -right-2 w-4 h-1 bg-gradient-to-r from-primary to-accent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
