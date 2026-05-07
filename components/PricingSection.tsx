import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

const pricingPlans = [
  {
    name: 'Starter',
    price: 99,
    description: 'Perfect for small teams and startups',
    features: [
      'Up to 100 candidate profiles',
      'Basic CV parsing',
      'Job posting (5 active jobs)',
      'Team collaboration (3 users)',
      'Email support',
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: 299,
    description: 'For growing recruitment teams',
    features: [
      'Up to 1,000 candidate profiles',
      'Advanced AI analysis',
      'Unlimited job postings',
      'Team collaboration (10 users)',
      'Interview scheduling',
      'Priority support',
      'Custom workflows',
      'API access',
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations',
    features: [
      'Unlimited candidates',
      'Advanced customization',
      'Dedicated account manager',
      'White-label options',
      'SSO & advanced security',
      'Custom integrations',
      '24/7 phone support',
      'SLA guarantee',
    ],
    highlighted: false,
  },
];

export function PricingSection() {
  return (
    <section className="py-20 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">
            Simple, Transparent Pricing
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            Choose the plan that works best for your team. All plans include a 14-day free trial.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => (
            <Card
              key={index}
              className={`p-8 relative transition-all duration-300 flex flex-col ${
                plan.highlighted
                  ? 'border-primary/50 bg-gradient-to-b from-primary/10 to-card ring-2 ring-primary/30 scale-105'
                  : 'border-border bg-card hover:border-primary/30'
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-3 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-foreground/60 text-sm mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline gap-1">
                  {typeof plan.price === 'number' ? (
                    <>
                      <span className="text-4xl font-bold text-foreground">
                        ${plan.price}
                      </span>
                      <span className="text-foreground/60">/month</span>
                    </>
                  ) : (
                    <span className="text-4xl font-bold text-foreground">
                      {plan.price}
                    </span>
                  )}
                </div>
              </div>

              <Button
                asChild
                className={`w-full mb-8 ${
                  plan.highlighted
                    ? 'bg-primary hover:bg-primary/90 text-primary-foreground'
                    : 'border-border hover:bg-muted text-foreground'
                }`}
                variant={plan.highlighted ? 'default' : 'outline'}
              >
                <Link href="/sign-up">Get Started</Link>
              </Button>

              <div className="space-y-3 flex-grow">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/80 text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-foreground/70 mb-4">
            All plans include a <span className="font-semibold text-foreground">14-day free trial</span> with full access.
          </p>
          <Button
            asChild
            variant="ghost"
            className="text-primary hover:text-primary/90"
          >
            <Link href="/pricing">View detailed comparison →</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
