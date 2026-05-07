import type { Metadata } from 'next';
import { Navigation } from '@/components/Navigation';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Check } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pricing - RecruiterAI',
  description:
    'Simple, transparent pricing for RecruiterAI. Plans starting at $99/month. 14-day free trial included.',
};

const plans = [
  {
    name: 'Starter',
    price: 99,
    description: 'Perfect for small teams',
    cta: 'Start Free Trial',
    features: [
      { name: 'Up to 100 candidate profiles', included: true },
      { name: 'Basic CV parsing and analysis', included: true },
      { name: 'Up to 5 active job postings', included: true },
      { name: 'Team members (up to 3)', included: true },
      { name: 'Email support', included: true },
      { name: 'Advanced filtering', included: false },
      { name: 'Interview scheduling', included: false },
      { name: 'API access', included: false },
    ],
    highlighted: false,
  },
  {
    name: 'Professional',
    price: 299,
    description: 'For growing teams',
    cta: 'Start Free Trial',
    features: [
      { name: 'Up to 1,000 candidate profiles', included: true },
      { name: 'Advanced AI analysis', included: true },
      { name: 'Unlimited job postings', included: true },
      { name: 'Team members (up to 10)', included: true },
      { name: 'Priority email & chat support', included: true },
      { name: 'Advanced filtering & workflows', included: true },
      { name: 'Interview scheduling', included: true },
      { name: 'API access', included: true },
    ],
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: null,
    priceLabel: 'Custom',
    description: 'For large organizations',
    cta: 'Contact Sales',
    features: [
      { name: 'Unlimited candidate profiles', included: true },
      { name: 'Custom AI models', included: true },
      { name: 'Unlimited everything', included: true },
      { name: 'Unlimited team members', included: true },
      { name: '24/7 phone + dedicated support', included: true },
      { name: 'Advanced customization', included: true },
      { name: 'White-label options', included: true },
      { name: 'SSO & advanced security', included: true },
    ],
    highlighted: false,
  },
];

export default function Pricing() {
  return (
    <>
      <Navigation />
      <main className="min-h-screen pt-24 pb-12">
        {/* Hero */}
        <section className="px-4 mb-20">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground">
              Simple, Transparent Pricing
            </h1>
            <p className="text-xl text-foreground/70 max-w-2xl mx-auto">
              All plans include a 14-day free trial with full access. No credit card required.
            </p>
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="px-4 mb-20">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {plans.map((plan, index) => (
                <Card
                  key={index}
                  className={`p-8 relative flex flex-col transition-all duration-300 ${
                    plan.highlighted
                      ? 'border-primary/50 bg-gradient-to-b from-primary/10 to-card ring-2 ring-primary/30 scale-105'
                      : 'border-border bg-card hover:border-primary/30'
                  }`}
                >
                  {plan.highlighted && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 bg-primary text-primary-foreground text-sm font-semibold rounded-full">
                      Most Popular
                    </div>
                  )}

                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {plan.name}
                    </h3>
                    <p className="text-foreground/60 text-sm mb-6">
                      {plan.description}
                    </p>
                    <div className="flex items-baseline gap-1 mb-2">
                      {plan.price ? (
                        <>
                          <span className="text-5xl font-bold text-foreground">
                            ${plan.price}
                          </span>
                          <span className="text-foreground/60">/month</span>
                        </>
                      ) : (
                        <span className="text-3xl font-bold text-foreground">
                          {plan.priceLabel}
                        </span>
                      )}
                    </div>
                    <p className="text-foreground/50 text-sm">
                      Billed annually (save 20%)
                    </p>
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
                    <Link href="/sign-up">{plan.cta}</Link>
                  </Button>

                  <div className="space-y-4 flex-grow">
                    {plan.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-start gap-3"
                      >
                        {feature.included ? (
                          <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        ) : (
                          <div className="w-5 h-5 rounded border border-border flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm ${
                            feature.included
                              ? 'text-foreground/80'
                              : 'text-foreground/40'
                          }`}
                        >
                          {feature.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-4 py-20 bg-card">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-foreground mb-12 text-center">
              Frequently Asked Questions
            </h2>

            <div className="space-y-6">
              {[
                {
                  q: 'Can I upgrade or downgrade anytime?',
                  a: 'Yes! You can change your plan anytime. Changes take effect on your next billing cycle.',
                },
                {
                  q: 'Do you offer annual discounts?',
                  a: 'Yes, all plans are 20% cheaper when billed annually. That&apos;s more than 2 months free!',
                },
                {
                  q: 'What happens after the 14-day free trial?',
                  a: 'Your trial converts to a paid plan. You&apos;ll only be charged if you add a payment method.',
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept all major credit cards, bank transfers, and can arrange custom billing for Enterprise plans.',
                },
                {
                  q: 'Is there a minimum contract?',
                  a: 'No, all plans are month-to-month. Cancel anytime without penalty.',
                },
                {
                  q: 'Do you offer custom plans?',
                  a: 'Yes! Contact our sales team if you need custom features, dedicated infrastructure, or volume discounts.',
                },
              ].map((faq, index) => (
                <div key={index}>
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    {faq.q}
                  </h4>
                  <p className="text-foreground/70">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 py-20">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-4">
                Ready to get started?
              </h2>
              <p className="text-lg text-foreground/70">
                Try any plan free for 14 days. Upgrade, downgrade, or cancel anytime.
              </p>
            </div>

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
